# Evangadi: AI-Powered Amharic Math Assistant for Grade 5

**Using Amazon Bedrock, RAG, and Addis Assistant TTS**

---

## Project Overview

Evangadi is a **web-based AI tutor** for grade 5 students that helps them understand math questions by:

- Extracting text from **images, PDFs, or text input** via OCR
- Generating **guided reasoning hints** in Amharic using **RAG** (Retrieval-Augmented Generation)
- Producing **audio hints** via **Addis Assistant TTS**

The pipeline is **modular, secure, and production-ready**.

### Backend Pipeline

1. **OCR (Bedrock Vision LLM)** – Extracts text from uploaded images or PDF snippets
2. **RAG (Knowledge-aware AI)** – Generates hints using structured reasoning
3. **TTS (Addis Assistant)** – Converts hints to Amharic audio
4. **Normalization & Metadata** – Cleans OCR text, adds page/source info for reproducibility
5. **OCR Confirmation Workflow** – Ensures extracted text is verified by the student

---

## AWS Architecture

Frontend (React Chat UI)
│
▼
API Gateway / Lambda (Express backend)
│
├─ Bedrock OCR Model
│
├─ Bedrock RAG Model
│
└─ Addis Assistant TTS

- Rate-limited API for security
- IAM-secured Bedrock calls
- Environment variables for keys & region configuration
- Handles both **text input** and **file uploads** with OCR toggle

---

## Environment Variables

| Name                   | Purpose                         |
| ---------------------- | ------------------------------- |
| `ADDIS_API_KEY`        | Key for Addis Assistant TTS     |
| `BEDROCK_OCR_MODEL_ID` | Bedrock Vision LLM for OCR      |
| `BEDROCK_RAG_MODEL_ID` | Bedrock model for RAG reasoning |
| `AWS_REGION`           | AWS region for Bedrock          |

---

## API Contract

**POST** `/api/process-question`

### **Text Input (JSON)**

```json
{
  "text_input": "የጥያቄ ጽሑፍ",
  "ocr_enabled": true,
  "confirm_question": false,
  "confirm_session": false,
  "page_number": 1,
  "student_name": "Abebe",
  "student_gender": "male"
}

| Field              | Type    | Description                    |          |            |
| ------------------ | ------- | ------------------------------ | -------- | ---------- |
| `input_file`       | file    | Image or cropped PDF snippet   |          |            |
| `source_type`      | string  | `"image"` or `"pdf"`           |          |            |
| `page_number`      | number  | Optional                       |          |            |
| `ocr_enabled`      | boolean | Enable OCR confirmation toggle |          |            |
| `confirm_question` | boolean | Has user confirmed OCR text?   |          |            |
| `student_name`     | string  | Student name                   |          |            |
| `student_gender`   | string  | `"male"                        | "female" | "unknown"` |


Responses
1️⃣ OCR Confirmation Required
{
  "status": "ocr_confirmation_required",
  "ocr_text": "የተገኘው ጽሑፍ",
  "message": "OCR ጽሑፍ እባክህ ያረጋግጡ ወይም ያስተካክሉ",
  "metadata": { "page_number": 1, "source": "ocr" }
}


Frontend prefills input box for editing and resubmission

Set confirm_question: true on resubmit

2️⃣ Success
{
  "text": "Generated AI hints in Amharic",
  "audio": "BASE64_WAV" | null
}


Display hints text

Play audio if available

3️⃣ Errors
{
  "error": "Descriptive error message"
}


Uses standard HTTP status codes: 400, 401, 403, 500

Notes & Limitations

OCR works best with high-quality images or PDFs

Amharic output only (no multilingual support yet)

Max tokens and performance depend on AWS Bedrock model configuration

Rate limiting implemented (5 requests/min per IP)

Backend designed for API Gateway + Lambda deployment


Deployment Recommendations

Deploy backend on AWS Lambda behind API Gateway

Secure Bedrock API calls using IAM roles

Use S3 or a temporary storage for large file uploads if needed

Configure Addis Ai API Key as a secure environment variable

Enable HTTPS and CORS for frontend-backend communication

Final Notes

Evangadi Ai Math Tutor is a production-ready AI tutoring backend with full OCR confirmation workflow, RAG reasoning, and TTS audio generation.

It is suitable for AWS cloud deployment with scalable serverless architecture and modular pipeline components.
```
