import {
  BedrockAgentRuntimeClient,
  RetrieveAndGenerateCommand,
} from "@aws-sdk/client-bedrock-agent-runtime";
import pino from "pino";

const logger = pino({ level: "info" });
// Create client ONCE and reuse it
const bedrockAgentClient = new BedrockAgentRuntimeClient({
  region: "eu-north-1", // change if needed
});
export async function runRAG(
  questionText,
  BEDROCK_RAG_MODEL_ARN,
  KB_ID,
  name,
  gender
) {
  let hints = "ምንም መረጃ አልተገኘም"; // default if RAG fails

  try {
    const pronoun = gender === "female" ? "አንቺ" : "አንተ";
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
- Give only 1 to 3 reasoning hints that help the student think visually or intuitively.
- Use ONLY mathematical terms, methods, and phrasing that appear in the provided knowledge base.
- Do NOT invent terminology, symbols, or strategies.
- Do NOT give the final answer.
- Be encouraging, playful, and concise.

Question:
${questionText}
`;

    const response = await bedrockAgentClient.send(
      new RetrieveAndGenerateCommand({
        input: { text: prompt },
        retrieveAndGenerateConfiguration: {
          type: "KNOWLEDGE_BASE",
          knowledgeBaseConfiguration: {
            knowledgeBaseId: KB_ID,
            modelArn: BEDROCK_RAG_MODEL_ARN,
            retrievalConfiguration: {
              vectorSearchConfiguration: {
                numberOfResults: 4,
              },
            },
          },
        },
      })
    );
    if (!response?.output?.text) {
      return hints;
    }
    return response.output.text;
  } catch (err) {
    logger.error({
      stage: "RAG",
      message: err.message,
      stack: err.stack,
    });
    throw err;
  }
}
