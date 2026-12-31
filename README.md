# yeYabu Tutor — AI-Powered Mathematics Tutoring

An Amharic-language tutoring web application designed to help Ethiopian Grade 5 students understand mathematics through guided explanations rather than simply receiving answers.

Developed during the AWS Mastery Bootcamp at Evangadi, the project combines a React frontend with a serverless Express backend, Amazon Bedrock, retrieval-augmented generation (RAG), and Amharic text-to-speech.

**Project status:** Previously deployed on AWS. The live application is not currently available; this repository documents the implementation. It is a learning and portfolio project, not a production educational service.

## Features

- Accepts typed mathematics questions and image uploads, including captured PDF textbook snippets.
- Uses a vision model on Amazon Bedrock for optical character recognition (OCR).
- Allows students to review and correct extracted text before requesting a hint, when OCR confirmation is enabled.
- Uses a Bedrock model and Knowledge Base to generate Amharic hints grounded in Grade 5 mathematics material.
- Provides optional Amharic audio through Addis Assistant text-to-speech.
- Includes the Grade 5 mathematics textbook as part of the frontend reading experience.

The tutor is designed to encourage independent reasoning. AI-generated explanations and OCR results may be inaccurate and should be checked against the textbook.

## Architecture

```mermaid
flowchart TD
    S[Student] --> F[React frontend]
    F --> G[Amazon API Gateway]
    G --> L[AWS Lambda - Express API]
    L --> I{Input type}
    I -->|Typed text| N[Normalize question]
    I -->|Image or PDF snippet| O[Amazon Bedrock vision model - OCR]
    O --> C{Confirmation requested?}
    C -->|Yes| F
    C -->|No or confirmed| N
    N --> R[Amazon Bedrock RAG]
    K[Bedrock Knowledge Base - Grade 5 mathematics] --> R
    R --> T[Amharic hints]
    T --> A[Optional Addis Assistant TTS]
    T --> L
    A --> L
    L --> G
    G --> F
```

The previous AWS deployment used S3 and CloudFront to serve the frontend and API Gateway with Lambda to run the backend. The Express application is wrapped with `@vendia/serverless-express` for Lambda; it also supports a local development listener on port 3001. Serverless Framework is used for the deployment configuration.

### Question processing sequence

```mermaid
sequenceDiagram
    autonumber
    participant FE as React Frontend
    participant API as API Gateway / Lambda / Express
    participant OCR as Bedrock OCR
    participant RAG as Bedrock RAG
    participant KB as Knowledge Base<br/>(curriculum textbook)
    participant TTS as Addis TTS

    FE->>API: POST /api/process-question
    alt File input (image or PDF)
        API->>OCR: Extract text
        OCR-->>API: OCR text
        opt Confirmation enabled and not confirmed
            API-->>FE: OCR confirmation required
            FE->>API: Resubmit corrected question
        end
    else Typed input
        Note over API: No OCR required
    end
    API->>RAG: Normalized question
    RAG->>KB: Retrieve relevant textbook content
    KB-->>RAG: Relevant context
    RAG-->>API: Guided Amharic hints (no final answer)
    opt TTS configured
        API->>TTS: Generate Amharic audio
        TTS-->>API: Audio if available
    end
    API-->>FE: HTTP 200: text and optional audio
```

### Backend workflow

1. Accept a typed question or uploaded file.
2. Extract text from the file using OCR when necessary.
3. Normalize the question and optionally return the extracted text for review.
4. Generate guided hints using the configured Bedrock model and Knowledge Base.
5. Request Amharic audio when a TTS API key is configured.
6. Return hint text and optional audio to the frontend.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, PDF viewing |
| Backend | Node.js, Express, Multer, Pino |
| AI and retrieval | Amazon Bedrock, OCR, RAG, Bedrock Knowledge Base |
| Cloud | AWS Lambda, API Gateway, S3, CloudFront, IAM |
| Audio | Addis Assistant TTS |
| Infrastructure and deployment | Serverless Framework |

## Repository structure

```text
yeyabu-tutor/
├── client/                    # React frontend
│   ├── public/                # Textbook and public assets
│   └── src/                   # UI, tutor and PDF components
├── server/
│   ├── app.js                 # Express application and API pipeline
│   ├── lambda.js              # AWS Lambda handler
│   └── services/
│       ├── ocrService.js      # OCR service
│       └── ragService.js      # RAG service
├── serverless.yml             # Deployment configuration
└── README.md
```

## API reference

`POST /api/process-question`

The endpoint accepts JSON for typed questions or multipart form data for uploaded files.

### Text request

```json
{
  "text_input": "12 + 8",
  "ocr_enabled": true,
  "confirm_question": false
}
```

### Request fields

| Field | Type | Description |
| --- | --- | --- |
| `text_input` | string | Typed or corrected question text |
| `input_file` | file | Uploaded image or captured PDF snippet; maximum 5 MiB per uploaded file |
| `ocr_enabled` | boolean | Enables the OCR confirmation step for file input |
| `confirm_question` | boolean | Indicates that the question has been confirmed |
| `page_number` | number | Optional textbook page reference |
| `student_name` | string | Optional personalization field |
| `student_gender` | string | Optional personalization field |

The OCR service still processes file inputs when confirmation is disabled; the toggle controls the confirmation step, not whether file OCR occurs. The backend accepts booleans and their string equivalents for the confirmation flags.

### OCR confirmation response

When a file is submitted with OCR confirmation enabled and the question has not yet been confirmed, the API may return:

```json
{
  "status": "ocr_confirmation_required",
  "ocr_text": "12 + 8",
  "message": "OCR ጽሑፍ እባክህ ያረጋግጡ ወይም ያስተካክሉ",
  "metadata": {
    "page_number": 1,
    "source": "ocr"
  }
}
```

The extracted text can then be corrected and resubmitted as `text_input`.

### Hint response

```json
{
  "text": "Amharic reasoning hints",
  "audio": null
}
```

The audio field contains a Base64 audio string when TTS succeeds, or `null` when unavailable. A RAG failure can return fallback text; an audio failure does not prevent the text response.

Missing input returns HTTP 400; unexpected processing failures can return HTTP 500. Requests exceeding the rate limiter receive HTTP 429.

## Configuration and local development

Clone the source repository:

```bash
git clone https://github.com/Bereket48/yeyabu-tutor.git
cd yeyabu-tutor
```

The frontend and backend have separate package manifests and lockfiles. Review the scripts in `client/package.json` and `server/package.json` before installing dependencies or starting services.

A functional end-to-end tutor requires configured AWS resources, suitable IAM permissions, and access to the required Bedrock models and Knowledge Base. Optional audio requires an Addis Assistant credential.

| Backend environment variable | Purpose |
| --- | --- |
| `AWS_REGION` | Bedrock client region; defaults to `us-east-1` in the Express application |
| `BEDROCK_OCR_MODEL_ID` | Bedrock vision model identifier |
| `BEDROCK_RAG_MODEL_ARN` | Bedrock model ARN used by the RAG service |
| `KB_ID` | Bedrock Knowledge Base identifier |
| `ADDIS_API_KEY` | Optional Addis Assistant TTS credential |
| `NODE_ENV` | Set to `development` to enable the local Express listener |

Keep credentials out of Git and frontend code. Use an appropriate local or cloud secret configuration and least-privilege IAM permissions. Do not deploy or send requests to cloud services without reviewing the infrastructure configuration and potential costs.

An end-to-end local startup command is intentionally omitted until the frontend API configuration and current dependency scripts are verified.

## Safeguards and limitations

- The Express endpoint configures a rate limit of two requests per minute per IP using `express-rate-limit`. This is not a verified global request quota or cloud spending cap.
- Multer limits individual uploads to 5 MiB; uploaded files are held in memory.
- The backend uses environment variables and AWS SDK credentials rather than requiring access keys in the frontend.
- OCR review allows students to correct recognized text before AI processing.
- The current implementation is an educational prototype. Before any public redeployment, review authentication, CORS, input validation, student-data handling, logging, dependency security and cloud cost controls.
- Do not submit real student personal data during demonstrations. Model, retrieval and OCR accuracy depend on the configured services and input quality.

## Project context

The project demonstrates serverless application design, API integration, multimodal input handling, RAG, localized AI-assisted education, and deployment on AWS.

Built as part of the Evangadi AWS Mastery Bootcamp.

[Developer portfolio](https://bereketabate.com/) · [GitHub](https://github.com/Bereket48)
