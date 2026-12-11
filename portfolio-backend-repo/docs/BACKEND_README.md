# Backend README — portfolio-backend

A minimal Node.js + TypeScript backend for the personal AI/ML & Cloud
portfolio. In version one it does exactly one thing: expose
`GET /api/health`. There is no database, no authentication, no contact
form, and no Gemini/AI API integration in this package.

## Prerequisites

- Node.js 18 or later (tested with Node 22.23.5 / npm 10.9.9)
- npm (ships with Node)

## Setup

```bash
cd server
npm install
```

No environment variables are required to run locally. `.env.example`
at the repository root documents the only two optional, non-secret
values (`PORT`, `NODE_ENV`). Copy it to `.env` only if you want to
override the default port for local development:

```bash
cp ../.env.example ../.env   # optional, local dev only
```

## Run (development)

```bash
npm run dev
```

Starts the server with `tsx watch`, auto-restarting on file changes.
Defaults to port 3000 unless `PORT` is set.

## Build (production)

```bash
npm run build
```

Compiles `src/**/*.ts` to `dist/` via `tsc`. This step was run during
generation and completed with no errors (see `TESTING.md`).

## Start (production)

```bash
npm start
```

Runs the compiled output: `node dist/index.js`. The server reads the
platform-provided `PORT` environment variable and binds to `0.0.0.0`,
which is required for containerized/managed runtimes (Cloud Run,
Google AI Studio Build's server-side runtime) to route traffic to it.
If `PORT` is unset or invalid, it falls back to `3000`.

## Type checking

```bash
npm run typecheck
```

Runs `tsc --noEmit`. Completed with no errors during generation.

## Tests

```bash
npm test
```

Runs the Vitest suite (health endpoint + error-handling tests). See
`TESTING.md` for the exact observed results.

## What this package intentionally does not include

Per the locked project decisions, this package does not include:

- A database or ORM
- Authentication or sessions
- A contact-form submission endpoint (no delivery provider has been
  selected or approved yet — a fake success response is prohibited)
- Any Gemini SDK, `GEMINI_API_KEY`, model provider, RAG, embeddings,
  vector database, or AI-agent framework
- An admin dashboard, CMS, queues, or microservices

Profile/projects content is expected to be served as typed static
frontend content from the Stitch-generated frontend rather than via a
new backend API, per requirement 4.10 of the specification — no such
API has been added here.
