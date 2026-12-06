<div align="center">

# InterviewAI

**An AI-powered voice mock interview platform that turns your resume into a realistic, adaptive interview — then grades it like a hiring manager.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white&style=flat-square)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white&style=flat-square)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?logo=mongodb&logoColor=white&style=flat-square)](https://www.mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square)](https://tailwindcss.com)
[![Groq](https://img.shields.io/badge/AI-Groq-F55036?style=flat-square)](https://groq.com)

[Overview](#overview) · [Features](#features) · [How It Works](#how-it-works) · [Architecture](#architecture) · [Getting Started](#getting-started) · [API Reference](#api-reference) · [Deployment](#deployment)

</div>

---

## Overview

InterviewAI is a full-stack mock interview platform built for candidates who want to practice under realistic conditions. It generates interview questions from a resume, a set of target skills, or a chosen HR track, conducts the session with voice narration and speech-to-text answers, adapts with follow-up questions, and produces a structured performance report when the session ends.

The project is organized as a monorepo with two independent applications:

| Application | Path | Purpose |
| --- | --- | --- |
| **Client** | `client/` | React single-page application for the landing page, authentication, interview room, and reports |
| **Server** | `server/` | Express REST API for authentication, resumes, interview orchestration, AI evaluation, and media handling |

---

## Features

### Interview experience

- **Four interview modes** — resume-based, skills-based, mixed, and HR.
- **Resume-aware questions** — PDF resumes are parsed and used to generate questions about your actual projects, technologies, and experience.
- **Adaptive difficulty** — questions progress from introductory to advanced within a session.
- **Real-time follow-ups** — vague or incomplete answers can trigger a single, topic-specific follow-up question.
- **Voice-first sessions** — questions are spoken aloud in the browser, and answers can be recorded with the microphone.
- **Live transcription** — recorded answers are transcribed server-side using Groq Whisper.
- **Session timer and recovery** — elapsed time is tracked accurately, and an in-progress session can be resumed from the dashboard.
- **Single active session enforcement** — prevents users from running conflicting interviews at the same time.

### Feedback and reporting

- **Per-answer evaluation** — overall, technical, communication, and confidence scores.
- **Targeted feedback** — strengths, weaknesses, and missing concepts for each answer.
- **Final performance report** — consolidated summary, strengths, weaknesses, missed concepts, actionable improvement suggestions, and a recommended learning path.
- **Interview history** — previous sessions and reports remain available from the dashboard.
- **Progress tracking** — review scores over time and identify weak areas before the real interview.

### Platform and security

- **JWT authentication** with hashed passwords.
- **Ownership checks** on resumes, interviews, questions, answers, and reports.
- **Input validation** with Zod on the server and React Hook Form + Zod on the client.
- **Rate limiting** for general traffic and AI-heavy endpoints.
- **Hardened HTTP headers** with Helmet and a configurable CORS allowlist.
- **Restricted uploads** — PDF resumes up to 5 MB; audio recordings up to 15 MB.
- **Account deletion** that cascades through interviews, questions, answers, feedback, and resumes.
- **Responsive UI** built with Tailwind CSS, Motion animations, and accessible components.

---

## How It Works

1. **Create an account** and sign in.
2. **Upload a resume** (optional, required for resume and mixed modes). The server extracts text with `pdf-parse` and stores the file in Cloudinary.
3. **Configure an interview** — choose a mode, difficulty, duration, and target skills or seniority.
4. **Start the session** — the AI generates a welcome message, interview plan, and question set.
5. **Answer by voice or text** — questions are spoken, answers are recorded, transcribed, and evaluated.
6. **Continue or follow up** — the engine selects the next planned question or injects one follow-up when warranted.
7. **Review the report** — when all questions are answered or the timer expires, the platform generates a final scorecard and learning plan.

### Question generation rules

| Duration | Questions generated |
| --- | --- |
| 10 minutes | 3 |
| 20 minutes | 5 |
| 30 minutes | 8 |

Generated interviews use the following sections: `introduction`, `resume`, `technical`, `behavioral`, `hr`, and `closing`.

---

## Architecture

```text
┌──────────────────────────┐
│   React SPA (Vite)       │
│   Tailwind · Zustand     │
│   React Query · Router   │
└────────────┬─────────────┘
             │ HTTPS / JSON
             ▼
┌──────────────────────────┐        ┌──────────────────────────┐
│   Express REST API       │───────▶│  MongoDB (Mongoose)      │
│   JWT auth · Zod         │        │  Users · Interviews      │
│   Multer · Rate limiting │        │  Questions · Answers     │
└──────┬──────────┬────────┘        │  Resumes · Reports       │
       │          │                 └──────────────────────────┘
       │          │
       │          ├─────────────────▶ Cloudinary (resume PDF storage)
       │          │
       │          └─────────────────▶ Groq
       │                              ├── LLM: question generation,
       │                              │   answer evaluation, reports
       │                              └── Whisper: speech-to-text
       │
       └──────────────────────────────▶ Browser MediaRecorder
                                        (audio sent to /api/transcription)
```

---

## Tech Stack

### Frontend

| Technology | Role |
| --- | --- |
| React 19 + TypeScript | UI and type safety |
| Vite | Development server and production build |
| Tailwind CSS 4 | Styling and responsive design |
| React Router 7 | Public, guest-only, and protected routes |
| TanStack Query 5 | Server state, caching, and mutations |
| Zustand 5 | Authentication, interview session, and UI state |
| React Hook Form + Zod | Form handling and schema validation |
| Axios | API client with interceptors and error normalization |
| Motion | Page and component animations |
| Sonner | Toast notifications |

### Backend

| Technology | Role |
| --- | --- |
| Node.js + Express 4 | REST API |
| TypeScript | Application language |
| MongoDB + Mongoose 9 | Persistence and data modeling |
| JWT + bcrypt | Authentication and password hashing |
| Zod | Request, parameter, and environment validation |
| Multer | In-memory PDF and audio uploads |
| Helmet + CORS | HTTP security and origin control |
| express-rate-limit | Abuse protection and AI request throttling |
| pdf-parse | Resume text extraction |

### External services

| Service | Role |
| --- | --- |
| Groq LLM | Interview generation, answer evaluation, final reports |
| Groq Whisper (`whisper-large-v3-turbo`) | Speech-to-text transcription |
| Cloudinary | Resume PDF storage |

---

## Project Structure

```text
.
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/              # Axios client and endpoint wrappers
│   │   ├── assets/           # Images and brand assets
│   │   ├── components/
│   │   │   ├── auth/         # Auth forms and shared UI
│   │   │   ├── interview/    # Interview room components
│   │   │   ├── landing/      # Marketing page sections
│   │   │   ├── layout/       # Navbars, footers, route guards
│   │   │   ├── profile/      # Account management
│   │   │   └── ui/           # Spinners, skeletons, shared primitives
│   │   ├── hooks/            # Query, auth, audio, narration hooks
│   │   ├── lib/              # Query client and helpers
│   │   ├── pages/            # Route-level screens
│   │   ├── schemas/          # Client-side Zod schemas
│   │   ├── store/            # Zustand stores
│   │   └── types/            # Shared TypeScript types
│   ├── .env.example
│   ├── vite.config.ts
│   └── vercel.json
│
└── server/
    ├── src/
    │   ├── config/           # Environment, database, upload config
    │   ├── middleware/       # Auth, validation, errors, rate limits
    │   ├── modules/
    │   │   ├── ai/           # Prompts, AI orchestration, types
    │   │   ├── answer/       # Answer model and evaluation storage
    │   │   ├── feedback/     # Report model and aggregation engine
    │   │   ├── interview/    # Interview routes, engine, and services
    │   │   ├── question/     # Question lifecycle management
    │   │   ├── resume/       # Resume parsing and storage
    │   │   ├── transcription/ # Audio upload and transcription
    │   │   └── user/         # Registration, login, profile deletion
    │   ├── services/         # Groq, Cloudinary, transcription clients
    │   ├── shared/           # Shared constants
    │   ├── types/            # Express and auth type extensions
    │   ├── utils/            # JWT, passwords, response helpers
    │   ├── app.ts            # Express application setup
    │   └── ...
    ├── .env.example
    ├── server.ts             # Vercel entry point (exports the Express app)
    ├── local.ts              # Local/Render/Railway bootstrap and graceful shutdown
    └── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** and npm
- **MongoDB** — a local instance or a MongoDB Atlas cluster
- **Groq API key** — from [console.groq.com](https://console.groq.com)
- **Cloudinary account** — cloud name, API key, and API secret
- A modern browser with microphone support for voice interviews

### 1. Clone the repository

```bash
git clone <repository-url> ai-interview-system
cd ai-interview-system
```

### 2. Set up the backend

```bash
cd server
npm install

# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Fill in `server/.env` using the reference below. Generate a strong JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the API in development mode:

```bash
npm run dev
```

The server starts on `http://localhost:5000` by default. Verify it with:

```bash
curl http://localhost:5000/health
```

A healthy response returns HTTP `200` with `"status": "ok"` and `"db": "connected"`.

### 3. Set up the frontend

In a second terminal:

```bash
cd client
npm install

# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Set the API URL in `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Then start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173`.

### 4. Environment reference

#### Server (`server/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | Yes | API port, typically `5000` |
| `NODE_ENV` | No | `development` or `production`; defaults to `development` |
| `MONGO_CONNECTION_STRING` | Yes | MongoDB local URI or Atlas connection string |
| `JWT_KEY` | Yes | Secret used to sign access tokens |
| `CLIENT_URL` | Production | Allowed frontend origin(s); comma-separated values are supported |
| `GROQ_API_KEY` | Yes | Groq API key |
| `GROQ_MODEL` | Yes | Chat model ID, for example `openai/gpt-oss-120b` |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |

> The server validates required variables at startup and exits with a clear error if any are missing. In development, CORS is permissive; in production, configure `CLIENT_URL` explicitly.

#### Client (`client/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes | Base URL of the deployed or local API |

> The checked-in `client/.env.example` points to a hosted API. Change it to `http://localhost:5000` when running locally.

---

## API Reference

**Base URL:** `http://localhost:5000`

Authenticated endpoints expect:

```http
Authorization: Bearer <access-token>
Content-Type: application/json
```

### System

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | API metadata |
| `GET` | `/health` | No | Health check with database status and uptime |

### Authentication

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/users/register` | No | Create an account |
| `POST` | `/api/users/login` | No | Sign in and receive an access token |
| `GET` | `/api/users/me` | Yes | Get the current user |
| `DELETE` | `/api/users/me` | Yes | Delete the account and all related data |

### Resumes

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/resumes/upload` | Yes | Upload a PDF resume (`multipart/form-data`, field: `resume`) |
| `GET` | `/api/resumes/me` | Yes | Get the most recent resume |

### Interviews

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/interviews` | Yes | Create an interview session |
| `GET` | `/api/interviews` | Yes | List the current user's interviews |
| `GET` | `/api/interviews/:id` | Yes | Get interview details |
| `POST` | `/api/interviews/:id/start` | Yes | Generate content and start the session |
| `POST` | `/api/interviews/:id/answer` | Yes | Submit an answer and receive the next question |
| `POST` | `/api/interviews/:id/report` | Yes | Generate or retrieve the final report |
| `DELETE` | `/api/interviews/:id` | Yes | Delete an interview and its dependent data |

### Transcription

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/transcription` | Yes | Transcribe an audio answer (`multipart/form-data`, field: `audio`) |

### Create an interview

```json
{
  "mode": "skills",
  "skills": ["React", "Node.js", "System Design"],
  "difficulty": "intermediate",
  "duration": 20
}
```

| Mode | Additional fields |
| --- | --- |
| `resume` | `resume` — resume ID |
| `skills` | `skills` — at least one skill |
| `mixed` | `resume` and at least one skill |
| `hr` | `experienceLevel` — `fresher` or `experienced` |

Constraints: `difficulty` is one of `beginner`, `intermediate`, or `advanced`; `duration` is a whole number between 5 and 30 minutes.

### Submit an answer

```json
{
  "questionId": "665f1c2a9b1e4a0012a3b456",
  "transcript": "The candidate's transcribed answer...",
  "isTimedOut": false
}
```

Transcripts are required and limited to 5,000 characters. Set `isTimedOut` to `true` when the session timer expires; the answer is still scored, but no further questions are injected.

### Response format

Most successful responses use a consistent envelope:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

Authentication endpoints are the exception: registration and login return an access token directly.

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

Errors return an appropriate HTTP status code:

```json
{
  "success": false,
  "message": "Human-readable explanation"
}
```

---

## AI Pipeline

### 1. Resume ingestion

- Uploads are limited to PDF files and 5 MB.
- `pdf-parse` extracts the resume text.
- The PDF is uploaded to Cloudinary, while the extracted text and metadata are stored in MongoDB.

### 2. Interview generation

- Mode-specific prompts combine resume text, skills, difficulty, duration, and experience level.
- The LLM is instructed to return strict JSON, which is validated before persistence.
- Question order is normalized server-side to protect database uniqueness constraints.

### 3. Answer evaluation

- Audio is transcribed by Groq Whisper with interview-oriented vocabulary hints.
- Each answer is scored on overall, technical, communication, and confidence dimensions.
- The model may request one follow-up question on the same topic; follow-ups cannot spawn further follow-ups.
- On timeout, the current answer is evaluated and the interview is completed immediately.

### 4. Final report

- Completed sessions are aggregated into a single report.
- Reports include a summary, strengths, weaknesses, missed concepts, improvement suggestions, and an ordered learning path.

---

## Security and Reliability

- Passwords are hashed with **bcrypt**; authentication uses **JWT bearer tokens**.
- Request bodies and route parameters are validated with **Zod** before reaching business logic.
- **Helmet** sets security-related HTTP headers, and **CORS** uses a configurable allowlist (`CLIENT_URL`) with preview support for `*.vercel.app` origins.
- **Rate limits** apply globally (300 requests per 15 minutes per IP) and to AI endpoints (30 requests per 15 minutes per authenticated user).
- Uploads enforce MIME type and size limits, and are held in memory rather than written to disk.
- Every resume, interview, question, answer, and report access is scoped to its owner.
- Account deletion removes dependent records to avoid orphaned data.
- The server handles `SIGTERM` and `SIGINT` with graceful shutdown and a forced-exit safety timeout.
- The client uses a 60-second timeout to tolerate cold starts on free-tier hosting, with a waking-server indicator after 4 seconds.

---

## Available Scripts

### Client

```bash
npm run dev       # Start Vite in development
npm run build     # Type-check and build for production
npm run lint      # Run ESLint
npm run preview   # Preview the production build locally
```

### Server

```bash
npm run dev       # Start the API with nodemon and ts-node
npm run build     # Compile TypeScript to dist/
npm start         # Run the compiled API (dist/server.js)
```

> Automated tests are not configured yet. Manual API and module test cases are documented in `server/postman_test_cases.md` and `server/answer_module_test_cases.md`.

---

## Deployment

### Frontend — Vercel

1. Import the repository into Vercel and create a separate project for the frontend.
2. In **Configure Project**, set the **Root Directory** to `client`. If the field is hidden, deploy first, then open **Settings → General → Root Directory**, set it to `client`, and redeploy.
3. Use the default Vite settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Add the environment variable:
   ```env
   VITE_API_BASE_URL=https://your-api.example.com
   ```
5. Deploy. The included `client/vercel.json` rewrites all routes to `index.html` for client-side routing.

### Backend — Render or Railway (recommended)

1. Create a new web service from the repository.
2. Set the **root directory** to `server`.
3. Configure:
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm start`
   - **Health check path:** `/health`
4. Add all server environment variables.
5. Set `CLIENT_URL` to the deployed frontend origin, for example:
   ```env
   CLIENT_URL=https://your-app.vercel.app
   ```
   Multiple origins can be separated by commas.

### Backend — Vercel (optional)

1. Create a second Vercel project from the same repository.
2. Set the **Root Directory** to `server`. Vercel detects Express automatically via the `server.ts` entry point and `server/vercel.json`.
3. Add the same server environment variables (including `CLIENT_URL` and `MONGO_CONNECTION_STRING`).
4. Deploy. MongoDB connections are reused across warm invocations.

> **Vercel upload limit:** Vercel Functions accept request bodies up to **4.5 MB** by default. Resume uploads are capped at 5 MB and audio answers at 15 MB, so a large audio answer can be rejected with `413 FUNCTION_PAYLOAD_TOO_LARGE`. If voice answers are important, run the API on Render or Railway, or keep recordings below 4.5 MB.

### Database — MongoDB Atlas

1. Create a cluster and database user.
2. Allow network access from your hosting provider.
3. Use the Atlas connection string as `MONGO_CONNECTION_STRING`.

---

## Troubleshooting

| Symptom | Resolution |
| --- | --- |
| `Missing required environment variables` | Compare `server/.env` against `server/.env.example` and restart |
| CORS errors in production | Set `CLIENT_URL` to the exact frontend origin, including protocol |
| Resume upload rejected | Confirm the file is a PDF and under 5 MB |
| Audio upload rejected | Confirm the browser produced an audio MIME type and the file is under 15 MB |
| Microphone unavailable | Use `localhost` or HTTPS, grant browser microphone permission, and check the selected input device |
| `You already have an active interview` | Complete or cancel the existing session before creating another |
| AI requests throttled | Wait for the 15-minute AI rate-limit window to reset |
| First request is slow | Free-tier hosting may cold-start the API; the client waits up to 60 seconds |

---

## Contributing

1. Fork the repository and create a feature branch.
2. Keep changes consistent with the existing module structure and naming.
3. Run `npm run lint` and `npm run build` in both applications before opening a pull request.
4. Describe the motivation, implementation, and verification steps in the pull request.

---

## License

Licensed under the **ISC License**. See `server/package.json` for the license declaration.

---

<div align="center">

**Built by Deep Roy**

If this project helped you prepare for an interview, consider giving it a star.

</div>
