// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import rateLimit from "express-rate-limit";
// import pino from "pino";
// import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
// import { runOCR } from "./services/ocrService.js";
// import { runRAG } from "./services/ragService.js";

// dotenv.config();
// /* ================================
//    ENVIRONMENT VARIABLES
// ================================ */
// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
// if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");
// const BEDROCK_OCR_MODEL_ID = process.env.BEDROCK_OCR_MODEL_ID;
// const BEDROCK_RAG_MODEL_ID = process.env.BEDROCK_RAG_MODEL_ID;
// const logger = pino({
//   level: "info",
//   // transport: { target: "pino-pretty", options: { colorize: true } },//crashes the Lambda initialization on AWS unless conditionalized as "transport: process.env.NODE_ENV === "development"?..."
// });
// function logStage(stage, details = {}) {
//   // Helper function for consistent logging
//   logger.info({
//     stage,
//     ...details,
//     ts: new Date().toISOString(),
//   });
// }
// const app = express();
// app.set("trust proxy", 1); // trust the first proxy (API Gateway). This will silence the X-Forwarded-For warning and allow express-rate-limit to work properly behind API Gateway.
// app.use(cors());
// app.use(express.json());
// /* ================================
//    Basic Rate Limiting Middleware
// ================================ */
// const limiter = rateLimit({
//   windowMs: 60 * 1000,
//   max: 5,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: "⚠️ Too many requests, please try again later.",
// });
// app.use("/api/process-question", limiter);
// /* ================================
//    Multer for file uploads with limits
// ================================ */
// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// // ===== Bedrock client =====
// const bedrockClient = new BedrockRuntimeClient({
//   region: process.env.AWS_REGION || "us-east-1",
// });
// /* ================================
//    Normalize OCR text for RAG ingestion
// ================================ */
// function normalizeForRAG(ocrText) {
//   return {
//     question_text: ocrText
//       .replace(/\r\n/g, "\n")
//       .replace(/[ ]{2,}/g, " ")
//       .trim(),
//     metadata: { source: "ocr_pipeline", timestamp: new Date().toISOString() },
//   };
// }
// /* ================================
//    Core endpoint
// ================================ */
// app.post(
//   "/api/process-question",
//   upload.single("input_file"), // parse incoming file
//   async (req, res) => {
//     try {
//       logStage("REQUEST_START", {
//         // 🔹Log: Request start
//         ip: req.ip,
//       });

//       const {
//         text_input,
//         confirm_session,
//         confirm_question,
//         page_number,
//         name,
//         gender,
//       } = req.body;

//       let ocrText = "";

//       /* ================================
//          1. Text input
//       ================================ */
//       if (text_input) {
//         ocrText = text_input;
//       } else if (req.file) {
//         logStage("OCR_START", {
//           // 🔹 Log: OCR start (only when file is used)
//           file_size: req.file.size,
//         });
//         /* ================================
//          2. File input → OCR via vision LLM
//       ================================ */
//         ocrText = await runOCR(
//           req.file?.buffer || text_input,
//           bedrockClient,
//           BEDROCK_OCR_MODEL_ID
//         );
//         logStage("OCR_SUCCESS", {
//           // 🔹 Log: OCR success
//           char_count: ocrText.length,
//         });
//       } else {
//         return res.status(400).json({ error: "No input provided" });
//       }
//       logStage("INPUT_CLASSIFIED", {
//         // 🔹 Log: Input classification
//         type: text_input ? "text" : req.file ? "file" : "unknown",
//         source_type: req.body.source_type || "text_input",
//         page_number: page_number || null,
//       });

//       /* ================================
//          3. Normalize OCR text
//       ================================ */
//       const normalized = normalizeForRAG(ocrText);

//       /* ================================
//          4. Check confirmation toggles
//       ================================ */
//       const sessionConfirmOn =
//         confirm_session === true || confirm_session === "true";
//       const questionConfirmOn =
//         confirm_question === true || confirm_question === "true";

//       if (sessionConfirmOn || questionConfirmOn) {
//         logStage("OCR_CONFIRMATION_REQUIRED", {
//           // 🔹 Log: OCR confirmation required
//           scope: sessionConfirmOn ? "session" : "question",
//         });

//         return res.json({
//           status: "ocr_confirmation_required",
//           scope: sessionConfirmOn ? "session" : "question",
//           ocr_text: normalized.question_text,
//           metadata: {
//             page_number: page_number || null,
//             source: "ocr",
//           },
//           message: "የተለቀቀውን ጽሑፍ ያረጋግጡ ወይም ያስተካክሉ",
//         });
//       }
//       logStage("QUESTION_FINALIZED", {
//         // 🔹 Log: Question finalized for RAG
//         length: normalized.question_text.length,
//         confirmed: sessionConfirmOn || questionConfirmOn ? true : false,
//       });
//       logStage("RAG_START", {
//         // 🔹 Log: RAG start
//         model: BEDROCK_RAG_MODEL_ID,
//       });

//       /* ================================
//          5. Send normalized text to KB-aware RAG
//       ================================ */
//       let hints = "ምንም መረጃ አልተገኘም";

//       hints = await runRAG(
//         // Decoupled RAG service, replacing the above commented code. Env. variables being passed for future flexibility.
//         normalized.question_text,
//         bedrockClient,
//         BEDROCK_RAG_MODEL_ID,
//         name,
//         gender
//       );
//       logStage("RAG_SUCCESS", {
//         // 🔹 Log: RAG success
//         hint_length: hints.length,
//       });

//       /* ================================
//          6. Addis TTS
//       ================================ */
//       let audioBase64 = null;
//       if (ADDIS_API_KEY && hints) {
//         try {
//           const ttsResp = await fetch(
//             "https://api.addisassistant.com/api/v1/audio",
//             {
//               method: "POST",
//               headers: {
//                 "X-API-Key": ADDIS_API_KEY,
//                 "Content-Type": "application/json",
//               },
//               body: JSON.stringify({
//                 text: hints,
//                 language: "am",
//                 stream: false,
//               }),
//             }
//           );

//           const ttsData = await ttsResp.json();
//           audioBase64 = ttsData.audio || null;
//         } catch (ttsErr) {
//           logger.error({
//             stage: "TTS",
//             message: ttsErr.message,
//             stack: ttsErr.stack,
//           });
//           throw ttsErr;
//         }
//       }
//       logger.info({
//         stage: "pipeline",
//         status: "success",
//         pageNumber: page_number || null,
//         sourceType: req.body.source_type || "text_input",
//       });

//       logStage("PIPELINE_SUCCESS", {
//         // 🔹 Log: Pipeline success
//         page_number: page_number || null,
//       });

//       res.json({ text: hints, audio: audioBase64 });
//     } catch (err) {
//       logStage("PIPELINE_ERROR", {
//         message: err.message,
//         stack: err.stack,
//       });

//       res.status(500).json({
//         error: err?.message || "Processing failed",
//       });
//     }
//   }
// );
// /* ================================
//    Start server
// ================================ */

// app.listen(3001, () => {
//   logger.info({ stage: "server", message: "Server running", port: 3001 }); //Using pino logger
// });
// export default app;

//********************************************************************************************************** */
//*****************Functional OCR Confirmation + app.listen conditioned to development only ****************************** */

import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv"; //not needed in Lambda
import rateLimit from "express-rate-limit";
import pino from "pino";
import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
import { runOCR } from "./services/ocrService.js";
import { runRAG } from "./services/ragService.js";

dotenv.config(); //not needed in Lambda

/* ================================
   ENVIRONMENT VARIABLES
================================ */
const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");

const BEDROCK_OCR_MODEL_ID = process.env.BEDROCK_OCR_MODEL_ID;
const BEDROCK_RAG_MODEL_ARN = process.env.BEDROCK_RAG_MODEL_ARN;
const KB_ID = process.env.KB_ID;

const logger = pino({ level: "info" });

function logStage(stage, details = {}) {
  logger.info({ stage, ...details, ts: new Date().toISOString() });
}

const app = express();
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());

/* ================================
   Rate Limiting Middleware
================================ */
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 2,
  standardHeaders: true,
  legacyHeaders: false,
  message: "⚠️ Too many requests, please try again later.",
});
app.use("/api/process-question", limiter);

/* ================================
   Multer for file uploads
================================ */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

// ===== Bedrock client =====
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
});

/* ================================
   Normalize OCR text for RAG ingestion
================================ */
function normalizeForRAG(ocrText) {
  return {
    question_text: ocrText
      .replace(/\r\n/g, "\n")
      .replace(/[ ]{2,}/g, " ")
      .trim(),
    metadata: { source: "ocr_pipeline", timestamp: new Date().toISOString() },
  };
}

/* ================================
   Core endpoint
================================ */
app.post(
  "/api/process-question",
  upload.single("input_file"),
  async (req, res) => {
    try {
      logStage("REQUEST_START", { ip: req.ip });

      const {
        text_input,
        confirm_question,
        page_number,
        student_name,
        student_gender,
        ocr_enabled,
      } = req.body;

      // STEP 2: Separate toggle from confirmation
      const ocrEnabled = ocr_enabled === true || ocr_enabled === "true";
      const isConfirmed =
        confirm_question === true || confirm_question === "true";

      let ocrText = "";

      /* ================================
         1. Text input
      ================================ */
      if (text_input && text_input.trim() !== "") {
        ocrText = text_input;
      } else if (req.file) {
        logStage("OCR_START", { file_size: req.file.size });

        /* ================================
           2. File input → OCR via vision LLM
        ================================ */
        ocrText = await runOCR(
          req.file.buffer,
          bedrockClient,
          BEDROCK_OCR_MODEL_ID
        );
        logStage("OCR_SUCCESS", { char_count: ocrText.length });
      } else {
        return res.status(400).json({ error: "No input provided" });
      }

      const normalized = normalizeForRAG(ocrText);

      /* ================================
         3. OCR Confirmation Logic (STEP 2A)
      ================================ */
      if (req.file && ocrEnabled && !isConfirmed) {
        logStage("OCR_CONFIRMATION_REQUIRED", {
          page_number: page_number || null,
        });

        return res.json({
          status: "ocr_confirmation_required",
          ocr_text: normalized.question_text,
          message: "OCR ጽሑፍ እባክህ ያረጋግጡ ወይም ያስተካክሉ",
          metadata: {
            page_number: page_number || null,
            source: "ocr",
          },
        });
      }

      logStage("QUESTION_FINALIZED", {
        length: normalized.question_text.length,
      });

      /* ================================
         4. Send to RAG model
      ================================ */
      let hints = "ምንም መረጃ አልተገኘም";

      try {
        hints = await runRAG(
          normalized.question_text,
          BEDROCK_RAG_MODEL_ARN,
          KB_ID,
          student_name,
          student_gender
        );
      } catch (ragErr) {
        logger.error({ stage: "RAG", message: ragErr.message });
      }

      /* ================================
         5. Addis TTS
      ================================ */
      let audioBase64 = null;
      if (ADDIS_API_KEY && hints) {
        try {
          const ttsResp = await fetch(
            "https://api.addisassistant.com/api/v1/audio",
            {
              method: "POST",
              headers: {
                "X-API-Key": ADDIS_API_KEY,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                text: hints,
                language: "am",
                stream: false,
              }),
            }
          );
          const ttsData = await ttsResp.json();
          audioBase64 = ttsData.audio || null;
        } catch (ttsErr) {
          logger.error({ stage: "TTS", message: ttsErr.message });
        }
      }

      logStage("PIPELINE_SUCCESS", { page_number: page_number || null });

      res.json({ text: hints, audio: audioBase64 });
    } catch (err) {
      logStage("PIPELINE_ERROR", { message: err.message, stack: err.stack });
      res.status(500).json({ error: err?.message || "Processing failed" });
    }
  }
);

/* ================================
   Start server
================================ */
// app.listen(3001, () => //Lambda doesn't need this
//   logger.info({ stage: "server", message: "Server running", port: 3001 })
// );
if (process.env.NODE_ENV === "development") {
  app.listen(3001, () => {
    logger.info({ stage: "server", message: "Dev server running", port: 3001 });
  });
}

export default app;
