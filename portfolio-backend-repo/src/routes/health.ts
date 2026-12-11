import { Router, type Request, type Response } from "express";

export const healthRouter = Router();

/**
 * GET /api/health
 *
 * Returns HTTP 200 only when the server is actually ready to serve
 * requests. Since this process has no database, queue, or external
 * dependency to warm up in version one, "ready" simply means "the
 * HTTP server has started and this handler is reachable" — there is
 * nothing else to verify yet. If a real readiness dependency is added
 * later, this handler must be updated to check it before returning 200.
 */
healthRouter.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    service: "portfolio-api",
  });
});
