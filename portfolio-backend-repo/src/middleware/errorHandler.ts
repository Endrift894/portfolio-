import type { NextFunction, Request, Response } from "express";

/**
 * 404 handler for any route that doesn't exist. Intentionally generic:
 * it must not echo back the requested path in a way that could be used
 * for enumeration, and it must not leak internals.
 */
export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: "Not found" });
}

/**
 * Final error handler. This is the single place that converts any
 * thrown/forwarded error into an HTTP response.
 *
 * Hard rules enforced here:
 * - Never include err.stack in the response.
 * - Never include process.env values in the response.
 * - Never include filesystem paths in the response.
 * - Log only minimal, non-sensitive operational info server-side.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // Minimal operational log: no secrets, no env vars, no stack trace,
  // no request bodies. Just enough to notice something went wrong.
  // eslint-disable-next-line no-console
  console.error("[portfolio-api] unhandled request error");

  if (res.headersSent) {
    return;
  }

  res.status(500).json({ error: "Internal server error" });
}
