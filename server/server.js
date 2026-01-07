//Version-ONE- - receiving ***simple hardcoded text*** to treat it as hypothetical incoming Bedrock output, process and send TTS audio back.
//************************************************************ */
//************************************************************ */
// // server/server.js
// import express from "express";
// import axios from "axios";
// import cors from "cors";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;

// // Endpoint to generate TTS from a hypothetical Bedrock text
// app.post("/generate-speech", async (req, res) => {
//   try {
//     // For now, mock Bedrock text
//     const bedrockText = req.body.text || "ሰላም ፣ እንዴት ነህ? ይህ የምሳሌ ጽሑፍ ነው።";

//     // Call Addis AI TTS
//     const response = await axios.post(
//       "https://api.addisassistant.com/api/v1/audio",
//       {
//         text: bedrockText,
//         language: "am",
//         stream: false,
//       },
//       {
//         headers: {
//           "X-API-Key": ADDIS_API_KEY,
//           "Content-Type": "application/json",
//         },
//         responseType: "json",
//       }
//     );

//     if (response.data && response.data.audio) {
//       // Decode base64
//       const audioBuffer = Buffer.from(response.data.audio, "base64");

//       res.set({
//         "Content-Type": "audio/wav",
//         "Content-Length": audioBuffer.length,
//       });
//       res.send(audioBuffer);
//     } else {
//       res.status(500).json({ error: "No audio returned from Addis TTS" });
//     }
//   } catch (err) {
//     console.error("Addis TTS error:", err.response?.data || err.message);
//     res.status(500).json({ error: "TTS failed" });
//   }
// });

// app.listen(3001, () =>
//   console.log("✅ Server running on http://localhost:3001")
// );
//Version-TWO- - receiving ***any text prompt*** from React to treat it as hypothetical incoming Bedrock output, process and send TTS audio back.
//************************************************************ */
//************************************************************ */
// import express from "express";
// import axios from "axios";
// import cors from "cors";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;

// // Endpoint to generate TTS from a prompt
// app.post("/generate-speech", async (req, res) => {
//   try {
//     const { prompt } = req.body;

//     if (!prompt) {
//       return res.status(400).json({ error: "Prompt is required" });
//     }

//     // Here, treat prompt as hypothetical Bedrock output
//     const bedrockText = prompt;

//     // Call Addis AI TTS
//     const response = await axios.post(
//       "https://api.addisassistant.com/api/v1/audio",
//       {
//         text: bedrockText,
//         language: "am",
//         stream: false,
//       },
//       {
//         headers: {
//           "X-API-Key": ADDIS_API_KEY,
//           "Content-Type": "application/json",
//         },
//         responseType: "json",
//       }
//     );

//     if (response.data && response.data.audio) {
//       // Decode base64
//       const audioBuffer = Buffer.from(response.data.audio, "base64");

//       res.set({
//         "Content-Type": "audio/wav",
//         "Content-Length": audioBuffer.length,
//       });
//       res.send(audioBuffer);
//     } else {
//       res.status(500).json({ error: "No audio returned from Addis TTS" });
//     }
//   } catch (err) {
//     console.error("Addis TTS error:", err.response?.data || err.message);
//     res.status(500).json({ error: "TTS failed" });
//   }
// });

// app.listen(3001, () =>
//   console.log("✅ Server running on http://localhost:3001")
// );
//Version-THREE- - Pipeline for cost effective OCR- - image-->[Tesseract on text + Vision Ai on maths]=>structured data-->Bedrock-->TTS. But this won't be a choice because Tesseract is weak on handwritten Amharic.
//************************************************************ */
//************************************************************ */

// import express from "express";
// import multer from "multer";
// import Tesseract from "tesseract.js";
// import fetch from "node-fetch";
// import fs from "fs";
// import OpenAI from "openai"; // Use a vision LLM model with real API key + npm install openai

// const app = express();
// const upload = multer({ dest: "uploads/" });

// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY }); // Use a vision LLM model with real API key in env
// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;

// app.post("/api/process-question", upload.single("image"), async (req, res) => {
//   try {
//     const imagePath = req.file.path;

//     // 1️⃣ Tesseract OCR for Amharic text
//     const {
//       data: { text: amharicText },
//     } = await Tesseract.recognize(imagePath, "amh", {
//       logger: (m) => console.log(m),
//     });

//     // 2️⃣ Vision LLM for math → LaTeX (pseudo‑call)
//     const imageBuffer = fs.readFileSync(imagePath);
//     const visionResponse = await openai.chat.completions.create({
//       model: "gpt-4.1-mini",
//       messages: [
//         {
//           role: "user",
//           content:
//             "Extract all mathematical formulas from this image and return them as LaTeX only.",
//         },
//         {
//           role: "user",
//           content: imageBuffer.toString("base64"),
//         },
//       ],
//     });
//     const mathLaTeX = visionResponse.choices[0].message.content.trim();

//     // 3️⃣ Build structured prompt
//     const structuredPrompt = `
// User Question (Amharic):
// ${amharicText.trim()}

// Equations:
// ${mathLaTeX}

// Instructions:
// Provide step‑by‑step hints that guide the user toward solving this problem. Do NOT give the final result.
// `;

//     // 4️⃣ Send to Bedrock (or your RAG system wrapper)
//     const ragResponse = await /* yourBedrockCall */ structuredPrompt;

//     const hintsText = ragResponse; // text with steps only

//     // 5️⃣ Generate TTS with Addis AI
//     const ttsResponse = await fetch(
//       "https://api.addisassistant.com/api/v1/audio",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "X-API-Key": ADDIS_API_KEY,
//         },
//         body: JSON.stringify({
//           text: hintsText,
//           language: "am",
//           stream: false,
//         }),
//       }
//     );

//     const ttsJson = await ttsResponse.json();
//     const audioBase64 = ttsJson.audio; // WAV base64

//     // Return structured hints + audio
//     res.json({
//       text: hintsText,
//       audio: audioBase64,
//     });

//     // Cleanup
//     fs.unlinkSync(imagePath);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Processing failed" });
//   }
// });

// app.listen(3000, () => console.log("Server listening on 3000"));
//The above code but using Server-Sent Events (SSE) to stream audio chunks from Node to React. Audio starts playing immediately while the backend is still generating it. Likewise this won't be a choice because Tesseract is weak on handwritten Amharic.
//****************** ***********************//
//****************** ***********************//
// import express from "express";
// import multer from "multer";
// import Tesseract from "tesseract.js";
// import fetch from "node-fetch";
// import fs from "fs";

// const app = express();
// const upload = multer({ dest: "uploads/" });

// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;

// // Dummy Vision LLM / math OCR function
// async function extractMath(imagePath) {
//   return "$x^2 + y^2 = z^2$"; // Replace with real math OCR
// }

// // Dummy hint generator (replace with Bedrock / RAG call)
// function generateStepHints(amharicText, mathLaTeX) {
//   return `
// 1. Read the Amharic question carefully: ${amharicText.trim()}
// 2. Analyze the formula: ${mathLaTeX.trim()}
// 3. Identify problem type.
// 4. Solve step by step.
// `;
// }

// // SSE endpoint for streaming audio
// app.post(
//   "/api/process-question-stream",
//   upload.single("image"),
//   async (req, res) => {
//     try {
//       const imagePath = req.file.path;

//       // 1️⃣ OCR
//       const {
//         data: { text: amharicText },
//       } = await Tesseract.recognize(imagePath, "amh", {
//         logger: (m) => console.log(m),
//       });

//       // 2️⃣ Math OCR
//       const mathLaTeX = await extractMath(imagePath);

//       // 3️⃣ Generate hints
//       const hintsText = generateStepHints(amharicText, mathLaTeX);

//       // 4️⃣ Set headers for SSE
//       res.setHeader("Content-Type", "text/event-stream");
//       res.setHeader("Cache-Control", "no-cache");
//       res.flushHeaders();

//       // 5️⃣ Call Addis AI TTS with streaming
//       const ttsResponse = await fetch(
//         "https://api.addisassistant.com/api/v1/audio",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             "X-API-Key": ADDIS_API_KEY,
//           },
//           body: JSON.stringify({
//             text: hintsText,
//             language: "am",
//             stream: true,
//           }),
//         }
//       );

//       // 6️⃣ Stream line-delimited chunks
//       const reader = ttsResponse.body.getReader();
//       const decoder = new TextDecoder("utf-8");

//       let audioBuffer = [];
//       while (true) {
//         const { done, value } = await reader.read();
//         if (done) break;

//         const chunkText = decoder.decode(value, { stream: true });
//         const lines = chunkText.split("\n").filter((l) => l.trim());

//         for (const line of lines) {
//           const parsed = JSON.parse(line);
//           if (parsed.audio_chunk) {
//             const chunkBytes = Buffer.from(parsed.audio_chunk, "base64");
//             audioBuffer.push(chunkBytes);
//             // Send chunk to React
//             res.write(`data: ${parsed.audio_chunk}\n\n`);
//           }
//         }
//       }

//       // Signal end of stream
//       res.write("event: done\ndata: end\n\n");
//       res.end();

//       fs.unlinkSync(imagePath);
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: "Streaming TTS failed" });
//     }
//   }
// );

// app.listen(3000, () => console.log("Server running on port 3000"));
//******************************************************************* */
//******************************************************************* */
//Version-FIVE- - Text input added and OCR by Vision Ai only -
// Inputs: image upload, PDF drag-select (with page navigation), text input
// OCR: Anthropic Cloude Vision LLM for images/PDF crops
// User confirmation toggle: session-based + per-question
// JSON normalization for RAG
// Hints generation: via your RAG backend
// TTS: Addis AI
// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import fs from "fs";
// import axios from "axios";
// // import { BedrockClient, InvokeModelCommand } from "@aws-sdk/client-bedrock";//CommonJS import. The @aws-sdk/client-bedrock package is CommonJS, so Node cannot destructure named exports directly in ESM.
// //************************************ */
// import bedrockPkg from "@aws-sdk/client-bedrock";//This imports the entire module as 'bedrockPkg' and destructures
// const { BedrockClient, InvokeModelCommand } = bedrockPkg;

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
// const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;
// const AWS_REGION = process.env.AWS_REGION || "us-east-1"; // adjust region
// const BEDROCK_MODEL_ID =
//   process.env.BEDROCK_MODEL_ID || "your-bedrock-model-id";

// if (!ADDIS_API_KEY || !CLAUDE_API_KEY) {
//   console.error("⚠️ Missing API keys for Addis or Cloude");
// }

// // ------------------------
// // Multer setup
// // ------------------------
// const upload = multer({ storage: multer.memoryStorage() });

// // ------------------------
// // Normalize OCR text for RAG
// // ------------------------
// function normalizeForRAG(ocrText) {
//   let normalized = ocrText
//     .replace(/\r\n/g, "\n")
//     .replace(/[ ]{2,}/g, " ")
//     .trim();

//   return {
//     question_text: normalized,
//     metadata: { source: "ocr_pipeline", timestamp: new Date().toISOString() },
//   };
// }

// // ------------------------
// // Core endpoint
// // ------------------------
// app.post(
//   "/api/process-question",
//   upload.single("input_file"),
//   async (req, res) => {
//     try {
//       const {
//         text_input,
//         confirm_session,
//         confirm_question,
//         source_type,
//         page_number,
//       } = req.body;

//       let ocrText = "";

//       // ------------------------
//       // 1. Text input
//       // ------------------------
//       if (text_input) {
//         ocrText = text_input;
//       }

//       // ------------------------
//       // 2. Image or PDF crop input
//       // ------------------------
//       else if (req.file) {
//         const buffer = req.file.buffer;

//         if (!CLAUDE_API_KEY) {
//           return res.status(500).json({ error: "Missing Cloude API key" });
//         }

//         // ------------------------
//         // Anthropic Cloude OCR
//         // ------------------------
//         try {
//           const cloudeResp = await axios.post(
//             "https://api.anthropic.com/v1/vision/ocr",
//             buffer,
//             {
//               headers: {
//                 "Content-Type": "application/octet-stream",
//                 "X-API-Key": CLAUDE_API_KEY,
//               },
//             }
//           );
//           ocrText = cloudeResp.data?.text || "";
//         } catch (ocrErr) {
//           console.error(
//             "Cloude OCR error:",
//             ocrErr.response?.data || ocrErr.message
//           );
//           return res.status(500).json({ error: "OCR failed" });
//         }
//       } else {
//         return res.status(400).json({ error: "No input provided" });
//       }

//       // ------------------------
//       // 3. Normalize for RAG
//       // ------------------------
//       const normalized = normalizeForRAG(ocrText);

//       // ------------------------
//       // 4. Check confirmation toggles
//       // ------------------------
//       const needsConfirmation =
//         (confirm_session === "true" && confirm_question === "true") ||
//         confirm_question === "true";

//       if (needsConfirmation) {
//         return res.json({ needs_confirmation: true, ocr_result: normalized });
//       }
//       // TEMP: just echo text for local testing
//       // console.log("Received text:", normalized.question_text); //xxxxxxxxxxxxxxxxx Uncomment for test 1 xxxxxxxxxxxxx
//       // res.json({ text: normalized.question_text, audio: null });
//       // return; // important to stop execution here //xxxxxxxxxxxxxxxxx Uncomment for test 1 xxxxxxxxxxxxx

//       // ------------------------
//       // 5. Send to AWS Bedrock RAG
//       // ------------------------
//       const bedrockClient = new BedrockClient({ region: AWS_REGION }); //xxxxxxxxxxxxxxxxxxxxx comment from here xxxxxxxxxxxx */
//       let hints = "No hints returned";

//       try {
//         const bedrockResp = await bedrockClient.send(
//           new InvokeModelCommand({
//             modelId: BEDROCK_MODEL_ID,
//             contentType: "application/json",
//             accept: "application/json",
//             input: JSON.stringify({ question_text: normalized.question_text }),
//           })
//         );
//         const bedrockOutput = JSON.parse(bedrockResp.body.toString());
//         hints = bedrockOutput.hints || "No hints returned";
//       } catch (bedrockErr) {
//         console.error("Bedrock RAG error:", bedrockErr);
//       }

//       // ------------------------
//       // 6. Addis TTS
//       // ------------------------
//       let audioBase64 = null;
//       if (ADDIS_API_KEY && hints) {
//         try {
//           const ttsResp = await axios.post(
//             "https://api.addisassistant.com/api/v1/audio",
//             { text: hints, language: "am", stream: false },
//             {
//               headers: {
//                 "X-API-Key": ADDIS_API_KEY,
//                 "Content-Type": "application/json",
//               },
//             }
//           );
//           if (ttsResp.data?.audio) audioBase64 = ttsResp.data.audio;
//         } catch (ttsErr) {
//           console.error("Addis TTS error:", ttsErr.response?.data || ttsErr);
//         }
//       }

//       res.json({ text: hints, audio: audioBase64 }); //xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx comment upto here xxxxxxxxxxxxxxxxxxxxx */
//     } catch (err) {
//       console.error("Pipeline error:", err);
//       res.status(500).json({ error: "Processing failed" });
//     }
//   }
// );

// // ------------------------
// // Start server
// // ------------------------
// app.listen(3001, () =>
//   console.log("✅ Server running on http://localhost:3001")
// );
//*************************The same code but with Bedrock and other API integration syntax correction************** */
//***************************************************************************************************************** */
import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from "@aws-sdk/client-bedrock-runtime";
import { TextDecoder } from "util";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
const AWS_REGION = process.env.AWS_REGION || "us-east-1";
const BEDROCK_OCR_MODEL_ID =
  process.env.BEDROCK_OCR_MODEL_ID || "your-ocr-model-id";
const BEDROCK_RAG_MODEL_ID =
  process.env.BEDROCK_RAG_MODEL_ID || "your-kb-aware-model-id";

if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");

// -----------------------------
// Multer for file uploads
// -----------------------------
const upload = multer({ storage: multer.memoryStorage() });

// -----------------------------
// Normalize OCR text for RAG ingestion
// -----------------------------
function normalizeForRAG(ocrText) {
  const normalized = ocrText
    .replace(/\r\n/g, "\n")
    .replace(/[ ]{2,}/g, " ")
    .trim();

  return {
    question_text: normalized,
    metadata: { source: "ocr_pipeline", timestamp: new Date().toISOString() },
  };
}

// -----------------------------
// Core endpoint
// -----------------------------
app.post(
  "/api/process-question",
  upload.single("input_file"),
  async (req, res) => {
    try {
      const { text_input, confirm_session, confirm_question, page_number } =
        req.body;

      let ocrText = "";

      // -----------------------------
      // 1. Text input
      // -----------------------------
      if (text_input) {
        ocrText = text_input;
      }

      // -----------------------------
      // 2. File input → OCR via Bedrock vision LLM
      // -----------------------------
      else if (req.file) {
        const buffer = req.file.buffer;

        const bedrockClient = new BedrockRuntimeClient({
          region: AWS_REGION,
        });

        try {
          const ocrResp = await bedrockClient.send(
            new InvokeModelCommand({
              modelId: BEDROCK_OCR_MODEL_ID, // inference profile ARN
              contentType: "application/json",
              accept: "application/json",
              body: JSON.stringify({
                anthropic_version: "bedrock-2023-05-31",
                max_tokens: 1000,
                messages: [
                  {
                    role: "user",
                    content: [
                      {
                        type: "image",
                        source: {
                          type: "base64",
                          media_type: "image/png",
                          data: buffer.toString("base64"),
                        },
                      },
                      {
                        type: "text",
                        text: "Extract all visible text exactly as written. Do not explain.",
                      },
                    ],
                  },
                ],
              }),
            })
          );

          const ocrOutput = JSON.parse(new TextDecoder().decode(ocrResp.body));

          ocrText = ocrOutput.content?.[0]?.text || "";
        } catch (ocrErr) {
          console.error("Bedrock OCR error:", ocrErr);
          return res.status(500).json({ error: "OCR failed" });
        }
      } else {
        return res.status(400).json({ error: "No input provided" });
      }

      // -----------------------------
      // 3. Normalize OCR text
      // -----------------------------
      const normalized = normalizeForRAG(ocrText);

      // -----------------------------
      // 4. Check confirmation toggles
      // -----------------------------
      // -----------------------------
      // 5. Send normalized text to KB-aware RAG (Claude)
      // -----------------------------
      let hints = "ምንም መረጃ አልተገኘም";

      try {
        const bedrockClient = new BedrockRuntimeClient({
          region: AWS_REGION,
        });

        const prompt = `
You are a helpful Amharic math tutor.

Step 1 (internal, do NOT output):
- Identify the main math concept(s) in the question.
- Check if any known methods, formulas, or definitions from your knowledge base apply.

Step 2 (output only):
- Give at most 3 reasoning hints that help the student think visually or intuitively.
- Use correct mathematical vocabulary ONLY if it naturally applies.
- If no known method applies, guide using intuition or reasoning instead.
- Do NOT give the final answer.
- Do NOT list formulas unless the student likely knows them.
- Use Amharic only.
- Be encouraging and playful.

Question:
${normalized.question_text}


Question:
${normalized.question_text}
`;

        const ragResp = await bedrockClient.send(
          new InvokeModelCommand({
            modelId: BEDROCK_RAG_MODEL_ID,
            contentType: "application/json",
            accept: "application/json",
            body: JSON.stringify({
              anthropic_version: "bedrock-2023-05-31",
              max_tokens: 800,
              temperature: 0.2,
              messages: [
                {
                  role: "user",
                  content: [{ type: "text", text: prompt }],
                },
              ],
            }),
          })
        );

        const ragOutput = JSON.parse(new TextDecoder().decode(ragResp.body));

        hints = ragOutput?.content?.[0]?.text || "ምልክት ማመንጨት አልተቻለም";
      } catch (ragErr) {
        console.error("Bedrock RAG error:", ragErr);
      }

      // -----------------------------
      // 6. Addis TTS
      // -----------------------------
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
          console.error("Addis TTS error:", ttsErr);
        }
      }

      res.json({ text: hints, audio: audioBase64 });
    } catch (err) {
      console.error("Pipeline error:", err);
      res.status(500).json({ error: "Processing failed" });
    }
  }
);

// -----------------------------
// Start server
// -----------------------------
app.listen(3001, () =>
  console.log("✅ Server running on http://localhost:3001")
);
