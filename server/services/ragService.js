// import { InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
// import { TextDecoder } from "util";
// import pino from "pino";

// const logger = pino({ level: "info" });

// export async function runRAG(
//   questionText,
//   bedrockClient,
//   BEDROCK_RAG_MODEL_ID
// ) {
//   let hints = "ምንም መረጃ አልተገኘም"; // default if RAG fails

//   try {
//     const prompt = `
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
// - Be concise.

// Question:
// ${questionText}
// `;

//     const ragResp = await bedrockClient.send(
//       new InvokeModelCommand({
//         modelId: BEDROCK_RAG_MODEL_ID,
//         contentType: "application/json",
//         accept: "application/json",
//         body: JSON.stringify({
//           anthropic_version: "bedrock-2023-05-31",
//           max_tokens: 300,
//           temperature: 0.1,
//           messages: [
//             { role: "user", content: [{ type: "text", text: prompt }] },
//           ],
//         }),
//       })
//     );

//     const ragOutput = JSON.parse(new TextDecoder().decode(ragResp.body));
//     hints = ragOutput?.content?.[0]?.text || hints;

//     return hints;
//   } catch (err) {
//     logger.error({
//       stage: "RAG",
//       message: err.message,
//       stack: err.stack,
//     });
//     throw err;
//   }
// }

//**************************Version 8 -- name and gender (to be adapted to app.js if test results are good)*************** */
//**************************Version 8 -- name and gender (to be adapted to app.js if test results are good)*************** */
import { InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { TextDecoder } from "util";
import pino from "pino";

const logger = pino({ level: "info" });

export async function runRAG(
  questionText,
  bedrockClient,
  BEDROCK_RAG_MODEL_ID,
  name,
  gender
) {
  let hints = "ምንም መረጃ አልተገኘም"; // default if RAG fails

  try {
    // Determine pronoun based on gender
    let pronoun = "";
    if (gender === "male") pronoun = "አንተ";
    else if (gender === "female") pronoun = "አንቺ";
    else pronoun = "አንተ";

    // Fallback name
    const studentName = name?.trim() || "ተማሪ";

    // Personalized RAG prompt
    const prompt = `
You are a helpful Amharic math tutor.

Student Name: ${studentName}
Pronoun: ${pronoun}

Step 1 (internal, do NOT output):
- Identify the main math concept(s) in the question.
- Check if any known methods, formulas, or definitions from your knowledge base apply.

Step 2 (output only):
- Address ${studentName} personally using their name and pronoun (${pronoun}) in Amharic.
- Give only 1 or 2 reasoning hints that help the student think visually or intuitively.
- Use ONLY mathematical terms, methods, and phrasing that appear in the provided knowledge base.
- Do NOT invent terminology, symbols, or strategies.
- Do NOT give the final answer.
- Be encouraging, playful, and concise (1-3 short sentences).

Question:
${questionText}
`;

    const ragResp = await bedrockClient.send(
      new InvokeModelCommand({
        modelId: BEDROCK_RAG_MODEL_ID,
        contentType: "application/json",
        accept: "application/json",
        body: JSON.stringify({
          anthropic_version: "bedrock-2023-05-31",
          max_tokens: 300,
          temperature: 0.1,
          messages: [
            { role: "user", content: [{ type: "text", text: prompt }] },
          ],
        }),
      })
    );

    const ragOutput = JSON.parse(new TextDecoder().decode(ragResp.body));
    hints = ragOutput?.content?.[0]?.text || hints;

    return hints;
  } catch (err) {
    logger.error({
      stage: "RAG",
      message: err.message,
      stack: err.stack,
    });
    throw err;
  }
}
