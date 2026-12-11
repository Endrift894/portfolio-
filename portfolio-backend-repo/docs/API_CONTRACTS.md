# API Contracts

This document lists **only endpoints that are actually implemented**
in this package. No other routes exist.

---

## `GET /api/health`

**Purpose:** Liveness/readiness check for the backend process.

**Method:** `GET`
**Path:** `/api/health`
**Auth required:** No
**Request body:** None
**Query parameters:** None

### Success response

**Status:** `200 OK` — returned only when the HTTP server has started
and is able to handle requests. (Version one has no external
dependency, such as a database, to additionally check before
reporting readiness.)

```json
{
  "status": "ok",
  "service": "portfolio-api"
}
```

### Error responses

This endpoint has no input to validate and no external dependency
that can fail in version one, so under normal operation it will not
return an error response. If an unexpected server error does occur
during the request lifecycle, the shared error handler applies (see
below) and returns `500` with a generic body — never a stack trace.

---

## Fallback behavior (not a route, but part of the contract)

### Unknown routes

**Status:** `404 Not Found`

```json
{ "error": "Not found" }
```

Applies to any path/method combination with no matching handler,
including unsupported methods on `/api/health` (e.g. `POST
/api/health`).

### Unhandled errors

**Status:** `500 Internal Server Error`

```json
{ "error": "Internal server error" }
```

Never includes a stack trace, environment variable values, or
filesystem paths. See `SECURITY.md` for the full policy.

---

## Explicitly not implemented

- No contact-form submission endpoint.
- No profile/projects data API (served as static typed frontend
  content instead).
- No authentication endpoints.
- No AI/Gemini endpoints of any kind.

If any of these are added in a future version, this file must be
updated at the same time the route is implemented — not before.
