//Version-ONE- - receiving ***simple hardcoded text*** to treat it as hypothetical incoming Bedrock output, process and send TTS audio back (TTS-check)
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
//Version-TWO- - receiving ***any text prompt*** from React to treat it as hypothetical incoming Bedrock output, process and send TTS audio back (TTS-check)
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

//Version-THREE- - Pipeline for cost effective OCR- - image-->[Tesseract on text + Vision Ai on maths]=>structured data-->Bedrock-->TTS. But abandoned because Tesseract is weak on handwritings and math.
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
//************************************************************* */
//************************************************************* */
//Version-FOUR-- The above code but using Server-Sent Events (SSE) to stream audio chunks from Node to React. Audio starts playing immediately while the backend is still generating it. Likewise this won't be a choice because Tesseract is weak on handwritten Amharic.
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
// import {
//   BedrockRuntimeClient,
//   InvokeModelCommand,
// } from "@aws-sdk/client-bedrock-runtime";
// import { TextDecoder } from "util";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
// const AWS_REGION = process.env.AWS_REGION || "us-east-1";
// const BEDROCK_OCR_MODEL_ID =
//   process.env.BEDROCK_OCR_MODEL_ID || "your-ocr-model-id";
// const BEDROCK_RAG_MODEL_ID =
//   process.env.BEDROCK_RAG_MODEL_ID || "your-kb-aware-model-id";

// if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");

// // -----------------------------
// // Multer for file uploads
// // -----------------------------
// // const upload = multer({ storage: multer.memoryStorage() });//unrestricted file size being uploaded to RAM.
// const upload = multer({
//   // Restrict file size to 5 MB. Next upgrade to s3 upload (1 user or 10,000 users → same pattern. Backend stays lightweight)
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
// });

// // -----------------------------
// // Normalize OCR text for RAG ingestion
// // -----------------------------
// function normalizeForRAG(ocrText) {
//   const normalized = ocrText
//     .replace(/\r\n/g, "\n")
//     .replace(/[ ]{2,}/g, " ")
//     .trim();

//   return {
//     question_text: normalized,
//     metadata: { source: "ocr_pipeline", timestamp: new Date().toISOString() },
//   };
// }

// // -----------------------------
// // Core endpoint
// // -----------------------------
// app.post(
//   "/api/process-question",
//   upload.single("input_file"), // multer middleware to parse the incoming multipart/form-data request and extract the file associated with the field name "input_file". It then makes this file available in the req.file property for further processing within the route handler.
//   async (req, res) => {
//     try {
//       const { text_input, confirm_session, confirm_question, page_number } =
//         req.body; //Destructure incoming fields

//       let ocrText = ""; // Placeholder for OCR text

//       // -----------------------------
//       // 1. Text input
//       // -----------------------------
//       if (text_input) {
//         ocrText = text_input;
//       }

//       // -----------------------------
//       // 2. File input → OCR via vision LLM
//       // -----------------------------
//       else if (req.file) {
//         const buffer = req.file.buffer; //This means that multer has stored the uploaded file in memory as a Buffer object, which is accessible via req.file.buffer. This allows working with the file's binary data directly without needing to read it from disk.

//         const bedrockClient = new BedrockRuntimeClient({
//           region: AWS_REGION,
//         });

//         try {
//           const ocrResp = await bedrockClient.send(
//             new InvokeModelCommand({
//               modelId: BEDROCK_OCR_MODEL_ID, // inference profile ARN
//               contentType: "application/json",
//               accept: "application/json",
//               body: JSON.stringify({
//                 anthropic_version: "bedrock-2023-05-31",
//                 max_tokens: 1000,
//                 messages: [
//                   {
//                     role: "user",
//                     content: [
//                       {
//                         type: "image",
//                         source: {
//                           type: "base64",
//                           media_type: "image/png",
//                           data: buffer.toString("base64"),
//                         },
//                       },
//                       {
//                         type: "text",
//                         text: "Extract all visible text exactly as written. Do not explain.",
//                       },
//                     ],
//                   },
//                 ],
//               }),
//             })
//           );

//           const ocrOutput = JSON.parse(new TextDecoder().decode(ocrResp.body));

//           ocrText = ocrOutput.content?.[0]?.text || ""; //But what if no text is found? This needs improvement.
//         } catch (ocrErr) {
//           console.error("Bedrock OCR error:", ocrErr);
//           return res.status(500).json({ error: "OCR failed" });
//         }
//       } else {
//         return res.status(400).json({ error: "No input provided" });
//       }

//       // -----------------------------
//       // 3. Normalize OCR text
//       // -----------------------------
//       const normalized = normalizeForRAG(ocrText);

//       // -----------------------------
//       // 4. Check confirmation toggles
//       // -----------------------------

//       const sessionConfirmOn =
//         confirm_session === true || confirm_session === "true";

//       const questionConfirmOn =
//         confirm_question === true || confirm_question === "true";

//       // If either toggle is ON → return OCR result for confirmation
//       if (sessionConfirmOn || questionConfirmOn) {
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

//       // -----------------------------
//       // 5. Send normalized text to KB-aware RAG (Claude)
//       // -----------------------------
//       let hints = "ምንም መረጃ አልተገኘም";

//       try {
//         const bedrockClient = new BedrockRuntimeClient({
//           region: AWS_REGION,
//         });

//         const prompt = `
// You are a helpful Amharic math tutor.

// Step 1 (internal, do NOT output):
// - Identify the main math concept(s) in the question.
// - Check if any known methods, formulas, or definitions from your knowledge base apply.

// Step 2 (output only):
// - Give only 1 or 2 reasoning hints that help the student think visually or intuitively.
// - Use ONLY mathematical terms, methods, and phrasing that appear in the provided knowledge base.
// - If the knowledge base does NOT contain a relevant method, say so clearly and give a very basic intuitive hint.
// - Do NOT invent terminology, symbols, or strategies.
// - If no known method applies, guide using intuition or reasoning instead.
// - Do NOT give the final answer.
// - Use Amharic only.
// - Be encouraging and playful.
// - Be concise (1-3 short sentences).

// Question:
// ${normalized.question_text}
// `;

//         const ragResp = await bedrockClient.send(
//           new InvokeModelCommand({
//             modelId: BEDROCK_RAG_MODEL_ID,
//             contentType: "application/json",
//             accept: "application/json",
//             body: JSON.stringify({
//               anthropic_version: "bedrock-2023-05-31",
//               max_tokens: 300,
//               temperature: 0.05, //low randomness for precise hints- Keeps language textbook-like (KB terms only)
//               messages: [
//                 {
//                   role: "user",
//                   content: [{ type: "text", text: prompt }],
//                 },
//               ],
//             }),
//           })
//         );

//         const ragOutput = JSON.parse(new TextDecoder().decode(ragResp.body));

//         hints = ragOutput?.content?.[0]?.text || "ምልክት ማመንጨት አልተቻለም";
//       } catch (ragErr) {
//         console.error("Bedrock RAG error:", ragErr);
//       }

//       // -----------------------------
//       // 6. Addis TTS
//       // -----------------------------
//       /* ---------- TTS STAGE (OPTIONAL) ---------- */
//       let audioBase64 = null;

//       if (process.env.ADDIS_API_KEY && hints) {
//         try {
//           const ttsResp = await fetch(
//             "https://api.addisassistant.com/api/v1/audio",
//             {
//               method: "POST",
//               headers: {
//                 "X-API-Key": process.env.ADDIS_API_KEY,
//                 "Content-Type": "application/json",
//               },
//               body: JSON.stringify({
//                 text: hints,
//                 language: "am",
//                 stream: false,
//               }),
//             }
//           );

//           if (!ttsResp.ok) {
//             throw new Error(`TTS HTTP ${ttsResp.status}`);
//           }

//           const ttsData = await ttsResp.json();
//           audioBase64 = ttsData.audio || null;
//         } catch (ttsErr) {
//           console.error("TTS failed:", ttsErr);
//         }
//       }

//       res.json({ text: hints, audio: audioBase64 });
//     } catch (err) {
//       console.error("Pipeline error:", err);
//       res.status(500).json({ error: "Processing failed" });
//     }
//   }
// );

// // -----------------------------
// // Start server
// // -----------------------------
// app.listen(3001, () =>
//   console.log("✅ Server running on http://localhost:3001")
// );

//************************************************************************** */
//************************************************************************** */
// // Version-SIX- - The above code but 1. used Bedrock client only once outside the endpoint for efficiency. Bedrock client instantiation moved outside the endpoint handler to avoid recreating it on every request, improving performance. 2. Added basic ****RATE LIMITING***** middleware to prevent abuse. 3.Improved error handling and responses using *****PINO***** for logging (helpful for CloudWatch integration).
// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import {
//   BedrockRuntimeClient,
//   InvokeModelCommand,
// } from "@aws-sdk/client-bedrock-runtime";
// import { TextDecoder } from "util";
// import fetch from "node-fetch";
// import rateLimit from "express-rate-limit";
// import pino from "pino"; //npm install pino
// dotenv.config();
// const logger = pino({
//   level: "info",
//   transport: {
//     target: "pino-pretty", // optional for local dev. npm install pino-pretty
//     options: { colorize: true },
//   },
// });

// const app = express();
// app.use(cors());
// app.use(express.json());
// /* ================================
//    Basic Rate Limiting Middleware
// ================================ */
// const limiter = rateLimit({
//   windowMs: 60 * 1000, // 1 minute
//   max: 2, // max 10 requests per IP per minute
//   standardHeaders: true, // return rate limit info in headers
//   legacyHeaders: false,
//   message: "⚠️ Too many requests, please try again later.",
// });

// // Apply to our main endpoint only
// app.use("/api/process-question", limiter); // Apply rate limiting middleware to the specific endpoint
// /* ================================
//    ENVIRONMENT VARIABLES
// ================================ */
// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
// const AWS_REGION = process.env.AWS_REGION || "us-east-1";
// const BEDROCK_OCR_MODEL_ID =
//   process.env.BEDROCK_OCR_MODEL_ID || "your-ocr-model-id";
// const BEDROCK_RAG_MODEL_ID =
//   process.env.BEDROCK_RAG_MODEL_ID || "your-kb-aware-model-id";

// if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");

// /* ================================
//    Multer for file uploads with limits
// ================================ */
// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5 MB safety limit
//   },
// });

// /* ================================
//    ✅ Create Bedrock client ONCE
//    (AWS best practice)
// ================================ */
// const bedrockClient = new BedrockRuntimeClient({
//   region: AWS_REGION,
// });

// /* ================================
//    Normalize OCR text for RAG ingestion
// ================================ */
// function normalizeForRAG(ocrText) {
//   const normalized = ocrText
//     .replace(/\r\n/g, "\n")
//     .replace(/[ ]{2,}/g, " ")
//     .trim();

//   return {
//     question_text: normalized,
//     metadata: {
//       source: "ocr_pipeline",
//       timestamp: new Date().toISOString(),
//     },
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
//       const { text_input, confirm_session, confirm_question, page_number } =
//         req.body;

//       let ocrText = ""; // Placeholder for OCR text

//       /* ================================
//          1. Text input
//       ================================ */
//       if (text_input) {
//         ocrText = text_input;
//       } else if (req.file) {
//         /* ================================
//          2. File input → OCR via vision LLM
//       ================================ */
//         try {
//           const buffer = req.file.buffer;

//           const ocrResp = await bedrockClient.send(
//             new InvokeModelCommand({
//               modelId: BEDROCK_OCR_MODEL_ID,
//               contentType: "application/json",
//               accept: "application/json",
//               body: JSON.stringify({
//                 anthropic_version: "bedrock-2023-05-31",
//                 max_tokens: 1000,
//                 messages: [
//                   {
//                     role: "user",
//                     content: [
//                       {
//                         type: "image",
//                         source: {
//                           type: "base64",
//                           media_type: "image/png",
//                           data: buffer.toString("base64"),
//                         },
//                       },
//                       {
//                         type: "text",
//                         text: "This is Amharic math. Extract all visible text exactly as written. Do not explain.",
//                       },
//                     ],
//                   },
//                 ],
//               }),
//             })
//           );

//           const ocrOutput = JSON.parse(new TextDecoder().decode(ocrResp.body));
//           ocrText = ocrOutput.content?.[0]?.text || "";

//           if (!ocrText.trim()) {
//             //Prevents sending empty questions to RAG → safer and cleaner.
//             return res.status(422).json({ error: "No text detected in image" });
//           }
//           // } catch (ocrErr) {
//           //   console.error("Bedrock OCR error:", ocrErr);
//           //   return res.status(500).json({ error: "OCR failed" });// Improved error handling below using pino-pretty
//           // }
//         } catch (ocrErr) {
//           logger.error({
//             stage: "OCR",
//             message: "Bedrock OCR failed",
//             error: ocrErr,
//           });
//           return res.status(500).json({ error: "OCR failed" });
//         }
//       } else {
//         return res.status(400).json({ error: "No input provided" });
//       }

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

//       /* ================================
//          5. Send normalized text to KB-aware RAG
//       ================================ */
//       let hints = "ምንም መረጃ አልተገኘም";

//       try {
//         const prompt = `
// You are a helpful Amharic math tutor.

// Step 1 (internal, do NOT output):
// - Identify the main math concept(s) in the question.
// - Check if any known methods, formulas, or definitions from your knowledge base apply.

// Step 2 (output only):
// - Give only 1 or 2 reasoning hints that help the student think visually or intuitively.
// - Use ONLY mathematical terms, methods, and phrasing that appear in the provided knowledge base.
// - If the knowledge base does NOT contain a relevant method, say so clearly and give a very basic intuitive hint.
// - Do NOT invent terminology, symbols, or strategies.
// - If no known method applies, guide using intuition or reasoning instead.
// - Do NOT give the final answer.
// - Use Amharic only.
// - Be encouraging and playful.
// - Be concise (1-3 short sentences).

// Question:
// ${normalized.question_text}
// `;

//         const ragResp = await bedrockClient.send(
//           new InvokeModelCommand({
//             modelId: BEDROCK_RAG_MODEL_ID,
//             contentType: "application/json",
//             accept: "application/json",
//             body: JSON.stringify({
//               anthropic_version: "bedrock-2023-05-31",
//               max_tokens: 300,
//               temperature: 0.05,
//               messages: [
//                 {
//                   role: "user",
//                   content: [{ type: "text", text: prompt }],
//                 },
//               ],
//             }),
//           })
//         );

//         const ragOutput = JSON.parse(new TextDecoder().decode(ragResp.body));
//         hints = ragOutput?.content?.[0]?.text || hints;
//         // } catch (ragErr) {
//         //   console.error("Bedrock RAG error:", ragErr);// Improved error handling below using pino-pretty
//         // }
//       } catch (ragErr) {
//         logger.error({
//           stage: "RAG",
//           message: "Bedrock RAG failed",
//           error: ragErr,
//         });
//       }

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
//           // } catch (ttsErr) {
//           //   console.error("Addis TTS error:", ttsErr);// Improved error handling below using pino-pretty
//           // }
//         } catch (ttsErr) {
//           logger.error({
//             stage: "TTS",
//             message: "Addis TTS failed",
//             error: ttsErr,
//           });
//         }
//       }
//       logger.info({
//         stage: "pipeline",
//         status: "success",
//         pageNumber: page_number || null,
//         sourceType: req.body.source_type || "text_input",
//       });
//       res.json({ text: hints, audio: audioBase64 });
//       // } catch (err) {
//       //   console.error("Pipeline error:", err);
//       //   res.status(500).json({ error: "Processing failed" });// Improved error handling below using pino-pretty
//       // }
//     } catch (err) {
//       logger.error({
//         stage: "pipeline",
//         message: "Unexpected error",
//         error: err,
//       });
//       res.status(500).json({ error: "Processing failed" });
//     }
//   }
// );

// /* ================================
//    Start server
// ================================ */
// // app.listen(3001, () =>
// //   console.log("✅ Server running on http://localhost:3001")
// // );
// app.listen(3001, () => {
//   logger.info({ stage: "server", message: "Server running", port: 3001 }); //Using pino logger
// });
//************************************************************************** */
//************************************************************************** */
// // Version-SEVEN- - The above code but DECOUPLED OCR and RAG services into separate modules for better maintainability and testability.
// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import fetch from "node-fetch";//will not be used in lambda serverless-express implementation.
// import rateLimit from "express-rate-limit";
// import pino from "pino";
// dotenv.config();
// import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
// import { runOCR } from "./services/ocrService.js";
// import { runRAG } from "./services/ragService.js";

// const logger = pino({
//   // Using Pino for structured logging
//   level: "info",
//   transport: {
//     target: "pino-pretty",
//     options: { colorize: true },
//   },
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
// app.use(cors());
// app.use(express.json());
// /* ================================
//    Basic Rate Limiting Middleware
// ================================ */
// const limiter = rateLimit({
//   //IP-based rate limiting to prevent abuse such as DoS attacks or excessive usage from a single source.
//   windowMs: 60 * 1000, // 1 minute
//   max: 5, // max 2 requests per IP per minute
//   standardHeaders: true, // return rate limit info in headers
//   legacyHeaders: false,
//   message: "⚠️ Too many requests, please try again later.",
// });

// app.use("/api/process-question", limiter); // Apply rate limiting middleware to the specific endpoint
// /* ================================
//    ENVIRONMENT VARIABLES
// ================================ */
// const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
// if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");
// const BEDROCK_OCR_MODEL_ID = process.env.BEDROCK_OCR_MODEL_ID;
// const BEDROCK_RAG_MODEL_ID = process.env.BEDROCK_RAG_MODEL_ID;
// /* ================================
//    Multer for file uploads with limits
// ================================ */
// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5 MB safety limit
//   },
// });

// /* ================================
//    Normalize OCR text for RAG ingestion
// ================================ */
// function normalizeForRAG(ocrText) {
//   const normalized = ocrText
//     .replace(/\r\n/g, "\n")
//     .replace(/[ ]{2,}/g, " ")
//     .trim();

//   return {
//     question_text: normalized,
//     metadata: {
//       source: "ocr_pipeline",
//       timestamp: new Date().toISOString(),
//     },
//   };
// }
// const bedrockClient = new BedrockRuntimeClient({
//   region: process.env.AWS_REGION || "us-east-1",
// });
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

//       const { text_input, confirm_session, confirm_question, page_number } =
//         req.body;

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
//         BEDROCK_RAG_MODEL_ID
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

//***************************************************Mocked API Endpoints version***************************** */
//***************************************************Mocked API Endpoints version***************************** */
// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import pino from "pino";

// const logger = pino({
//   transport: { target: "pino-pretty", options: { colorize: true } },
// });
// function logStage(stage, details = {}) {
//   logger.info({ stage, ...details, ts: new Date().toISOString() });
// }

// const app = express();
// app.use(cors());
// app.use(express.json());

// const upload = multer({ storage: multer.memoryStorage() });

// app.post(
//   "/api/process-question",
//   upload.single("input_file"),
//   async (req, res) => {
//     try {
//       const { text_input, confirm_session, confirm_question, page_number } =
//         req.body;
//       logStage("REQUEST_START", { ip: req.ip });

//       // --------------------
//       // Generate long mock OCR text
//       // --------------------
//       let ocrText = text_input;

//       if (!ocrText && req.file) {
//         // Concatenate multiple Amharic sentences for longer mock OCR
//         ocrText = [
//           "ይህ ነገር በቀላሉ እንዴት እንደሚታይ ለማሳየት የተፈጥሮ ጽሑፍ ነው፡፡",
//           "ተጨማሪ ጽሑፍ ለምሳሌ በማባዛትና በማካፈል ቁጥሮች ላይ እንዴት መስራት እንደሚቻል ይገልጻል፡፡",
//           "ይህ ጽሑፍ ለፍላጎት በቀላሉ እንደሚታይ ይረዳል፡፡",
//           "በተጨማሪም የምሳሌ ጥያቄዎችን እንዴት መፍታት እንደሚቻል ይወስናል፡፡",
//           "ለምሳሌ 5 + 3 ይሆናል፡፡ 5 - 3 ደግሞ ይሆናል፡፡",
//         ].join(" ");
//       }

//       if (!ocrText) return res.status(400).json({ error: "No input provided" });

//       // --------------------
//       // OCR confirmation
//       // --------------------
//       const sessionConfirmOn =
//         confirm_session === "true" || confirm_session === true;
//       const questionConfirmOn =
//         confirm_question === "true" || confirm_question === true;

//       if (sessionConfirmOn || questionConfirmOn) {
//         return res.json({
//           status: "ocr_confirmation_required",
//           scope: sessionConfirmOn ? "session" : "question",
//           ocr_text: ocrText,
//           metadata: {
//             page_number: page_number || null,
//             source: req.file ? "pdf/image" : "text_input",
//           },
//           message: "Please confirm or edit the OCR text",
//         });
//       }

//       // --------------------
//       // Mock RAG response
//       // --------------------
//       const hints = `📝 Mock hint: "${ocrText}"`;

//       // --------------------
//       // Mock TTS response
//       // --------------------
//       const audioBase64 =
//         "UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=";

//       logStage("PIPELINE_SUCCESS", { page_number: page_number || null });
//       res.json({ text: hints, audio: audioBase64 });
//     } catch (err) {
//       logStage("PIPELINE_ERROR", { message: err.message, stack: err.stack });
//       res.status(500).json({ error: err?.message || "Processing failed" });
//     }
//   }
// );

// app.listen(3001, () => {
//   logger.info({ stage: "server", message: "This is a mock server running on port 3001" });
// });
// Version-Eight- - Version 7 with name and gender used in RAG responses
import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fetch from "node-fetch"; //will not be used in lambda serverless-express implementation.
import rateLimit from "express-rate-limit";
import pino from "pino";
dotenv.config();
import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
import { runOCR } from "./services/ocrService.js";
import { runRAG } from "./services/ragService.js";

const logger = pino({
  // Using Pino for structured logging
  level: "info",
  transport: {
    target: "pino-pretty",
    options: { colorize: true },
  },
});
function logStage(stage, details = {}) {
  // Helper function for consistent logging
  logger.info({
    stage,
    ...details,
    ts: new Date().toISOString(),
  });
}

const app = express();
app.use(cors());
app.use(express.json());
/* ================================
   Basic Rate Limiting Middleware
================================ */
const limiter = rateLimit({
  //IP-based rate limiting to prevent abuse such as DoS attacks or excessive usage from a single source.
  windowMs: 60 * 1000, // 1 minute
  max: 5, // max 2 requests per IP per minute
  standardHeaders: true, // return rate limit info in headers
  legacyHeaders: false,
  message: "⚠️ Too many requests, please try again later.",
});

app.use("/api/process-question", limiter); // Apply rate limiting middleware to the specific endpoint
/* ================================
   ENVIRONMENT VARIABLES
================================ */
const ADDIS_API_KEY = process.env.ADDIS_API_KEY;
if (!ADDIS_API_KEY) console.warn("⚠️ Missing Addis API key");
const BEDROCK_OCR_MODEL_ID = process.env.BEDROCK_OCR_MODEL_ID;
const BEDROCK_RAG_MODEL_ID = process.env.BEDROCK_RAG_MODEL_ID;
/* ================================
   Multer for file uploads with limits
================================ */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB safety limit
  },
});

/* ================================
   Normalize OCR text for RAG ingestion
================================ */
function normalizeForRAG(ocrText) {
  const normalized = ocrText
    .replace(/\r\n/g, "\n")
    .replace(/[ ]{2,}/g, " ")
    .trim();

  return {
    question_text: normalized,
    metadata: {
      source: "ocr_pipeline",
      timestamp: new Date().toISOString(),
    },
  };
}
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
});
/* ================================
   Core endpoint
================================ */
app.post(
  "/api/process-question",
  upload.single("input_file"), // parse incoming file
  async (req, res) => {
    try {
      logStage("REQUEST_START", {
        // 🔹Log: Request start
        ip: req.ip,
      });

      const {
        text_input,
        confirm_session,
        confirm_question,
        page_number,
        name,
        gender,
      } = req.body;

      let ocrText = "";

      /* ================================
         1. Text input
      ================================ */
      if (text_input) {
        ocrText = text_input;
      } else if (req.file) {
        logStage("OCR_START", {
          // 🔹 Log: OCR start (only when file is used)
          file_size: req.file.size,
        });
        /* ================================
         2. File input → OCR via vision LLM
      ================================ */
        ocrText = await runOCR(
          req.file?.buffer || text_input,
          bedrockClient,
          BEDROCK_OCR_MODEL_ID
        );
        logStage("OCR_SUCCESS", {
          // 🔹 Log: OCR success
          char_count: ocrText.length,
        });
      } else {
        return res.status(400).json({ error: "No input provided" });
      }
      logStage("INPUT_CLASSIFIED", {
        // 🔹 Log: Input classification
        type: text_input ? "text" : req.file ? "file" : "unknown",
        source_type: req.body.source_type || "text_input",
        page_number: page_number || null,
      });

      /* ================================
         3. Normalize OCR text
      ================================ */
      const normalized = normalizeForRAG(ocrText);

      /* ================================
         4. Check confirmation toggles
      ================================ */
      const sessionConfirmOn =
        confirm_session === true || confirm_session === "true";
      const questionConfirmOn =
        confirm_question === true || confirm_question === "true";

      if (sessionConfirmOn || questionConfirmOn) {
        logStage("OCR_CONFIRMATION_REQUIRED", {
          // 🔹 Log: OCR confirmation required
          scope: sessionConfirmOn ? "session" : "question",
        });

        return res.json({
          status: "ocr_confirmation_required",
          scope: sessionConfirmOn ? "session" : "question",
          ocr_text: normalized.question_text,
          metadata: {
            page_number: page_number || null,
            source: "ocr",
          },
          message: "የተለቀቀውን ጽሑፍ ያረጋግጡ ወይም ያስተካክሉ",
        });
      }
      logStage("QUESTION_FINALIZED", {
        // 🔹 Log: Question finalized for RAG
        length: normalized.question_text.length,
        confirmed: sessionConfirmOn || questionConfirmOn ? true : false,
      });
      logStage("RAG_START", {
        // 🔹 Log: RAG start
        model: BEDROCK_RAG_MODEL_ID,
      });

      /* ================================
         5. Send normalized text to KB-aware RAG
      ================================ */
      let hints = "ምንም መረጃ አልተገኘም";

      hints = await runRAG(
        // Decoupled RAG service, replacing the above commented code. Env. variables being passed for future flexibility.
        normalized.question_text,
        bedrockClient,
        BEDROCK_RAG_MODEL_ID,
        name,
        gender
      );
      logStage("RAG_SUCCESS", {
        // 🔹 Log: RAG success
        hint_length: hints.length,
      });

      /* ================================
         6. Addis TTS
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
          logger.error({
            stage: "TTS",
            message: ttsErr.message,
            stack: ttsErr.stack,
          });
          throw ttsErr;
        }
      }
      logger.info({
        stage: "pipeline",
        status: "success",
        pageNumber: page_number || null,
        sourceType: req.body.source_type || "text_input",
      });

      logStage("PIPELINE_SUCCESS", {
        // 🔹 Log: Pipeline success
        page_number: page_number || null,
      });

      res.json({ text: hints, audio: audioBase64 });
    } catch (err) {
      logStage("PIPELINE_ERROR", {
        message: err.message,
        stack: err.stack,
      });

      res.status(500).json({
        error: err?.message || "Processing failed",
      });
    }
  }
);

/* ================================
   Start server
================================ */

app.listen(3001, () => {
  logger.info({ stage: "server", message: "Server running", port: 3001 }); //Using pino logger
});
