import { InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { TextDecoder } from "util";
import pino from "pino";

const logger = pino({ level: "info" });

export async function runOCR(
  inputBufferOrText,
  bedrockClient,
  BEDROCK_OCR_MODEL_ID
) {
  // If it's already text, return as-is
  if (typeof inputBufferOrText === "string") return inputBufferOrText;

  try {
    const ocrResp = await bedrockClient.send(
      new InvokeModelCommand({
        modelId: BEDROCK_OCR_MODEL_ID,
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
                    data: inputBufferOrText.toString("base64"),
                  },
                },
                {
                  type: "text",
                  text: "This is Amharic math. Extract all visible text exactly as written. Do not explain.",
                },
              ],
            },
          ],
        }),
      })
    );

    const ocrOutput = JSON.parse(new TextDecoder().decode(ocrResp.body));
    const text = ocrOutput.content?.[0]?.text || "";

    if (!text.trim()) {
      // Prevent sending empty questions to RAG
      throw new Error("No text detected in image");
    }

    return text;
  } catch (err) {
    logger.error({
      stage: "OCR",
      message: err.message,
      stack: err.stack,
    });
    throw err;
  }
}
