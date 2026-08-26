# Self-Evaluating RAG Lesson Content Generator — Backend

Express API that generates a beginner lesson, evaluates it against a strict pass/fail rubric, and regenerates with feedback. MongoDB stores each run so later runs can avoid repeating past failures (persistent feedback memory, not machine learning).

## Stack

- Node.js (CommonJS) + Express.js
- MongoDB + Mongoose
- Gemini API (JSON structured output)
- Zod

## Setup

```powershell
cd backend
Copy-Item .env.example .env
```

Set `MONGO_URI` and `GEMINI_API_KEY`. Never commit `.env`.

```bash
npm install
npm run dev
```

`POST /api/lessons/generate` can take 1–3 minutes because it may call Gemini up to six times (generate + evaluate, up to three attempts).

## Scripts

| Command       | Description                      |
|---------------|----------------------------------|
| `npm run dev` | Start with nodemon               |
| `npm start`   | Start with Node                  |

## Architecture

```
Routes → Controllers → agentOrchestrator
                           ├─ memoryService      (MongoDB history)
                           ├─ lessonGenerator    (prompts + Zod lesson)
                           ├─ lessonEvaluator    (prompts + Zod rubric)
                           └─ geminiService      (HTTP to Gemini only)
```

Loop (hard stop after 3 attempts, `MAX_RETRIES = 2`):

1. Load past rejection patterns for the same topic.
2. `generateLesson()` then `evaluateLesson()`.
3. If every rubric checkpoint is PASS → save and return.
4. If any checkpoint is FAIL → write a rejection log and `regenerateLesson(previousLesson, feedback)`.
5. Repeat until pass or attempts are exhausted.
6. If still failing, return the best attempt (most PASS checkpoints) plus the rejection log.

## API

### Health

`GET /api/health`

### Generate (default topic: Introduction to RAG)

`POST /api/lessons/generate`

```json
{ "topic": "Introduction to RAG" }
```

Response `data` includes `runId`, `topic`, `status` (`PASSED` or `FAILED`), `attempts`, `lesson`, `evaluation`, `rejectionLog`.

### History

- `GET /api/lessons` — recent generation runs
- `GET /api/lessons/:id` — one run by id

## Environment

| Variable         | Purpose                                      |
|------------------|----------------------------------------------|
| `PORT`           | HTTP port (default `5000`)                   |
| `MONGO_URI`      | MongoDB connection string                    |
| `GEMINI_API_KEY` | Gemini API key                               |
| `GEMINI_MODEL`   | Model id (default `gemini-2.5-flash`)        |
| `NODE_ENV`       | `development` or `production`                |
