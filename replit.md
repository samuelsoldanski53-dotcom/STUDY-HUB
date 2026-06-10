# Skymax Study

An AI-powered ATPL study app for student pilots at Skymax Aviation Limited, Nairobi. Students can quiz themselves, generate flashcards, get revision notes, and solve problems — all driven by an AI tutor with deep aviation knowledge.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `OPENAI_API_KEY` — OpenAI API key for AI study features

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 + OpenAI SDK (direct, using OPENAI_API_KEY)
- Frontend: React + Vite + Tailwind CSS + shadcn/ui
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Routing: wouter
- Markdown: react-markdown + remark-gfm

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI contract (source of truth)
- `lib/db/src/schema/` — Drizzle DB schemas (conversations, messages, study_sessions)
- `artifacts/api-server/src/routes/openai/` — AI chat routes (SSE streaming)
- `artifacts/api-server/src/routes/study/` — subjects, sessions, progress routes
- `artifacts/study-app/src/` — React frontend

## Architecture decisions

- AI tutor uses a full ATPL aviation system prompt embedded in the server route — the frontend just sends plain messages
- Chat uses SSE (Server-Sent Events) streaming — responses appear word by word in real time
- Conversations are persisted in PostgreSQL so chat history survives page refreshes
- Study sessions track mode/subject/score for progress analytics
- OpenAI API key used directly (not Replit AI Integrations proxy)

## Product

- **Dashboard** — 8 ATPL subjects, recent sessions, progress stats
- **Study modes** — Quiz (MCQ, one question at a time), Flashcard (flip cards), Notes (revision summaries), Solver (step-by-step solutions)
- **AI Chat** — real-time streaming responses from an aviation-expert AI tutor
- **Progress tracker** — scores by subject with charts and session history

## Subjects

AGK (Aircraft General Knowledge), ALW (Air Law), NAV (Navigation), MET (Meteorology), HP (Human Performance), OPC (Operational Procedures), POF (Principles of Flight), FPP (Flight Planning & Performance)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- The OpenAI integration libs copied from templates (`lib/integrations-openai-ai-server`, `lib/integrations-openai-ai-react`) are NOT used — they require the Replit AI proxy env vars. The API server uses the `openai` package directly with `OPENAI_API_KEY`.
- Those libs are excluded from root `tsconfig.json` references to avoid typecheck errors.
- The `sendOpenaiMessage` generated hook does NOT work for SSE — use raw `fetch` with `ReadableStream` on the client.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
