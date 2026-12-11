# Security Notes

## Secrets

- This backend defines **no secret environment variables** in version
  one. `.env.example` documents only `PORT` and `NODE_ENV`, both of
  which are non-secret and optional.
- No real `.env` file, API key, token, or password is included in this
  package or in the generated ZIP.
- `.gitignore` excludes `.env`, `.env.local`, and `.env.*.local` so a
  real environment file can never be accidentally committed.
- No Gemini SDK, `GEMINI_API_KEY`, or any other model-provider
  credential is referenced anywhere in this codebase, per the locked
  project decision that no AI runtime integration exists in version
  one.

## Error handling

- All errors are funneled through a single error-handling middleware
  (`src/middleware/errorHandler.ts`).
- The error handler **never** includes in its response:
  - the error's stack trace,
  - any `process.env` value,
  - any filesystem path.
- On an unhandled error it returns a generic `500` body:
  `{ "error": "Internal server error" }`.
- Unknown routes return a generic `404` body
  (`{ "error": "Not found" }`) that does not echo the requested path,
  avoiding route-enumeration leakage through response content.

## Logging

- Logging is intentionally minimal: each request logs only its HTTP
  method and path (e.g. `[portfolio-api] GET /api/health`).
- Logging does **not** include: request headers, request bodies, query
  strings, client IP addresses, cookies, or any other personal data.
- Error logs record only a fixed, generic message
  (`[portfolio-api] unhandled request error`) — never the error object
  itself, to avoid incidentally logging sensitive data that might be
  attached to it.

## Input validation

- Version one implements exactly one route, `GET /api/health`, which
  accepts no request body, query parameters, or path parameters, so
  there is no user-controlled input to validate yet.
- If any input-accepting route is added in a future version, it must
  come with explicit validation and corresponding tests before it is
  considered implemented, per `TESTING.md`'s standard.

## Network/runtime

- The server binds to `0.0.0.0` (not `localhost`) so that it is
  reachable inside managed/containerized runtimes such as Cloud Run or
  Google AI Studio Build's server-side runtime — this is required for
  those platforms to route traffic to the process, not a security
  weakening on its own, since these platforms control the external
  network boundary themselves.
- The server respects the platform-provided `PORT` rather than
  hard-coding a port, falling back to `3000` only when `PORT` is
  absent or invalid.
