# Testing — commands, coverage, and observed results

All commands below were **actually executed** during generation of
this package, in a Node v22.23.5 / npm 10.9.9 container. Nothing in
this document is a prediction — results shown are what was observed.

## 1. Install

```bash
cd server
npm install
```

**Observed result:** succeeded — 157 packages added, 0 errors.

## 2. Type checking

```bash
npm run typecheck
```

Runs `tsc -p tsconfig.json --noEmit`.

**Observed result:** completed with no output and exit code 0 (no
type errors).

## 3. Automated tests

```bash
npm test
```

Runs the Vitest suite in `test/health.test.ts`.

**Observed result:**

```
✓ test/health.test.ts (4 tests) 42ms
Test Files  1 passed (1)
     Tests  4 passed (4)
```

### What is covered

| Test | What it verifies |
|---|---|
| `GET /api/health` returns 200 with expected JSON body | Matches the exact contract in the spec: `{"status":"ok","service":"portfolio-api"}` |
| `GET /api/health` never includes stack trace / env values / internal paths | Response body contains no stack-trace-like pattern, no `/home/` path, no literal `process.env` |
| Unknown route returns generic 404 | `{"error":"Not found"}`, no path echo |
| `POST /api/health` (unsupported method) returns 404 | Confirms no input-accepting route was accidentally implemented |

### What is recommended, not yet implemented

- Input validation tests: **not applicable yet** — there are no
  input-accepting routes in version one (no contact form, no
  profile/projects API). This document should be updated with real
  input-validation tests at the same time any such route is
  implemented, not before.

## 4. Production build

```bash
npm run build
```

Runs `tsc -p tsconfig.json`, compiling `src/**/*.ts` to `dist/`.

**Observed result:** succeeded, exit code 0. Verified output files:

```
dist/
├── config/
├── index.js
├── middleware/
└── routes/
```

## 5. Production runtime smoke test

```bash
PORT=8089 node dist/index.js
curl -i http://127.0.0.1:8089/api/health
curl -i http://127.0.0.1:8089/api/nope
```

**Observed result:**

- Server logged `[portfolio-api] listening on 0.0.0.0:8089
  (development)` — confirming it respected the injected `PORT=8089`
  rather than a hard-coded port, and bound to `0.0.0.0`.
- `GET /api/health` → `HTTP/1.1 200 OK`,
  body `{"status":"ok","service":"portfolio-api"}` — exact match to
  the spec's required contract.
- `GET /api/nope` → `HTTP/1.1 404 Not Found`,
  body `{"error":"Not found"}`.
- Server shut down cleanly on signal with no errors logged.

## Summary

| Check | Status |
|---|---|
| Install | ✅ executed, succeeded |
| Type check | ✅ executed, 0 errors |
| Unit/integration tests | ✅ executed, 4/4 passed |
| Production build | ✅ executed, succeeded |
| Runtime smoke test (real PORT binding + live HTTP calls) | ✅ executed, succeeded |
| Input-validation tests | ⏳ recommended for future input-accepting routes only — none exist yet |
