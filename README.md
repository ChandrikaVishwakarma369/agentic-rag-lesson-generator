```markdown
# 🤖 Autonomous Self-Evaluating Agentic Lesson Generator

An enterprise-grade, multi-agent AI system designed to autonomously create, validate, and refine beginner-friendly educational lessons on technical topics (specifically tailored for 12th-grade comprehension). 

The platform features an autonomous **Generator-Evaluator Self-Correction Feedback Loop**, strict 7-point rubric inspection, dynamic deliberate failure injection, persistent audit logging in MongoDB, and a sleek modern dashboard built with React, Tailwind CSS, and Vite.

---

## 📌 Key Architectural Highlights

* **Multi-Agent Orchestration:** Independent `GeneratorService` (Authoring Agent) and `EvaluatorService` (Reviewing Agent) coordinating seamlessly under an orchestrator.
* **Autonomous Self-Correction Loop:** When content fails the evaluator's quality checks, targeted remediation instructions are dynamically constructed and injected into subsequent generation attempts until all criteria pass.
* **Strict 7-Point Pedagogical Rubric:** Validates for factual accuracy, simple non-academic language, real-world analogies, zero unexplained jargon, core concept coverage, step-by-step pipeline flow, and standalone completeness.
* **Deliberate Failure Injection (Demo Mode):** An interactive UI toggle to inject deliberate pedagogical flaws on Attempt 1, demonstrating real-time AI error detection and successful self-correction on Attempt 2.
* **Persistent Execution Logging:** MongoDB persistence capturing run IDs, timestamps, attempt iterations, rejected check details, instructor prompts, and the final lesson.

---

```

## 🔄 Agentic Workflow Lifecycle

```text
                    ┌─────────────────────────┐
                    │    User Input Topic     │
                    └────────────┬────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
          ┌────────►│     Generator Agent     │
          │         │  (Drafts JSON Lesson)   │
          │         └────────────┬────────────┘
          │                      │
          │                      ▼
          │         ┌─────────────────────────┐
          │         │     Evaluator Agent     │
          │         │ (7-Point Rubric Checks) │
          │         └────────────┬────────────┘
          │                      │
          │            ┌─────────┴─────────┐
          │            │                   │
          │            ▼                   ▼
          │     ┌──────────────┐   ┌──────────────┐
          │     │  CRITERIA    │   │ ALL CRITERIA │
          │     │    FAILED    │   │    PASSED    │
          │     │  (FAIL)      │   │    (PASS)    │
          │     └──────┬───────┘   └──────┬───────┘
          │            │                  │
          │            ▼                  │
          │   ┌─────────────────────┐     │
          └───│ Remediation         │     │
              │ Instructions        │     │
              │ (Self-Correction)   │     │
              └─────────────────────┘     │
                                          │
                                          ▼
                              ┌─────────────────────────┐
                              │  MongoDB Audit Storage  │
                              └────────────┬────────────┘
                                           │
                                           ▼
                              ┌─────────────────────────┐
                              │  Interactive Dashboard  │
                              └─────────────────────────┘                       ▼


```

---

## 💻 Tech Stack

* **Frontend:** React 18, Vite, Tailwind CSS, Lucide React, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB & Mongoose ODM
* **AI Provider:** Google Gemini API (`@google/genai` official SDK)
* **Model:** `gemini-3.6-flash`

---

## 📂 Project Structure

```text
Take-Home-Assessment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                 # MongoDB connection logic
│   │   │   └── constants.js          # Default models, retry caps, rubrics
│   │   ├── controllers/
│   │   │   └── lesson.controller.js  # Express request/response handler
│   │   ├── models/
│   │   │   └── LessonRun.js          # MongoDB schema (attempts, audits, outputs)
│   │   ├── routes/
│   │   │   └── lesson.routes.js      # REST API route endpoints
│   │   ├── services/
│   │   │   ├── gemini.service.js     # @google/genai SDK wrapper
│   │   │   ├── generator.service.js  # Authoring Agent (Prompt construction)
│   │   │   ├── evaluator.service.js  # Quality Agent (7-point rubric check)
│   │   │   └── orchestrator.service.js # Multi-attempt self-correction loop
│   │   └── app.js                    # Express app setup & CORS middleware
│   ├── .env.example                  # Environment configuration template
│   ├── package.json
│   └── server.js                     # Backend bootstrap server
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx            # Sleek application top-bar
│   │   │   ├── LessonViewer.jsx      # 7-section structured lesson renderer
│   │   │   ├── RejectionLogViewer.jsx# Audit log for failed attempts & feedback
│   │   │   ├── RubricBadge.jsx       # PASS/FAIL badge components
│   │   │   └── WorkflowTracker.jsx   # Live attempt & status tracker
│   │   ├── services/
│   │   │   └── api.js                # Axios client for backend communication
│   │   ├── App.jsx                   # Main layout & reactive state manager
│   │   ├── index.css                 # Tailwind directives & glow effects
│   │   └── main.jsx                  # React application entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md                         # Main documentation

```

---

## ⚙️ Setup & Installation Guide

### Prerequisites

* **Node.js:** v18+ installed on your system
* **MongoDB:** Running locally on default port (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection URI
* **Gemini API Key:** Obtainable from [Google AI Studio](https://aistudio.google.com/apikey)

---

### Step 1: Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd Take-Home-Assessment

```

---

### Step 2: Backend Setup

1. Open a terminal and navigate to the backend folder:
```bash
cd backend

```


2. Install backend dependencies:
```bash
npm install

```


3. Configure Environment Variables:
Create a `.env` file in the `backend/` root directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/rag-lesson-generator
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
GEMINI_MODEL=gemini-3.6-flash

```


4. Start the backend server:
```bash
npm run dev

```


*The server will boot at `http://localhost:5000` and automatically connect to MongoDB.*

---

### Step 3: Frontend Setup

1. Open a **new terminal tab/window** and navigate to the frontend folder:
```bash
cd frontend

```


2. Install frontend dependencies:
```bash
npm install

```


3. Configure Frontend Environment (Optional):
Ensure `frontend/.env` exists:
```env
VITE_API_BASE_URL=http://localhost:5000/api

```


4. Start the frontend development server:
```bash
npm run dev

```


*The application will launch at `http://localhost:5173`.*

---

## 🧪 Testing & Verification Scenarios

### Scenario A: Standard Agentic Generation

1. Open `http://localhost:5173` in your browser.
2. Enter any topic (e.g., `Introduction to RAG`, `How DNS Works`, `What is Quantum Computing`).
3. Leave **Demo Mode** unchecked.
4. Click **Start Agentic Generation**.
5. **Expected Result:** The generator creates the lesson, the evaluator scores all 7 criteria as **PASS**, and the final lesson is displayed immediately in 1 attempt.

### Scenario B: Deliberate Error Injection & Self-Correction (Demo Mode)

1. Check the box **⚡ Demo Mode: Inject deliberate failure on Attempt 1 (Test Evaluator)**.
2. Click **Start Agentic Generation**.
3. **Expected Result:**
* **Attempt 1:** Evaluator catches deliberate flaws (e.g., missing relatable real-world example, complex unexplained jargon) and marks them **FAIL**.
* **Self-Correction:** Evaluator generates specific remediation instructions and routes them back to the Generator.
* **Attempt 2:** The Generator amends the lesson following the instructions, the Evaluator marks all 7 points **PASS**, and the updated lesson is returned.
* **UI Inspection:** The **Rejection History & Feedback Loop** section becomes visible, displaying the exact failing criteria and the prompt adjustments made.



---

## 📊 7-Point Evaluator Rubric Criteria

| # | Checkpoint Criterion | Validation Description |
| --- | --- | --- |
| **1** | **Accuracy & Grounding** | Explanations are factually correct and free of scientific/technical errors. |
| **2** | **Beginner-Friendly Language** | Uses simple, conversational English accessible to non-technical learners. |
| **3** | **Teaches Through Example** | Contains a vivid, relatable real-world analogy. |
| **4** | **No Unexplained Jargon** | Technical terms (e.g., embeddings, vectors, latency) are immediately demystified. |
| **5** | **Key Concept Coverage** | Thoroughly explains the fundamental mechanism of the subject. |
| **6** | **Coherent Teaching Flow** | Follows logical pedagogy: Definition → Value → Analogy → Mechanism → Summary. |
| **7** | **Standalone Completeness** | Requires zero external context or prerequisites to understand. |

---

## 🌐 API Reference

### 1. Trigger Generation Workflow

* **Method:** `POST`
* **Path:** `/api/lessons/generate`
* **Body:**
```json
{
  "topic": "Introduction to RAG",
  "demoInjectFailure": false
}

```



### 2. Fetch All Lesson History

* **Method:** `GET`
* **Path:** `/api/lessons`
* **Description:** Returns all historical runs, evaluation scorecards, and audit logs.

### 3. Fetch Single Run Audit

* **Method:** `GET`
* **Path:** `/api/lessons/:id`
* **Description:** Retrieves attempt-by-attempt breakdown and evaluator feedback for a specific generation.

### 4. Health Check

* **Method:** `GET`
* **Path:** `/api/health`
* **Response:** `{"success": true, "message": "API is running"}`

```

```