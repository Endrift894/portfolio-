import express, { type Express } from "express";
import { config } from "./config/env";
import { healthRouter } from "./routes/health";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

export function createApp(): Express {
  const app = express();

  // Minimal, privacy-conscious operational logging: method + path only.
  // No headers, bodies, query strings, or IPs are logged.
  app.use((req, _res, next) => {
    // eslint-disable-next-line no-console
    console.log(`[portfolio-api] ${req.method} ${req.path}`);
    next();
  });

  app.use("/api", healthRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

/* istanbul ignore next -- exercised via integration test, not unit coverage */
function start(): void {
  const app = createApp();

  app.listen(config.port, config.host, () => {
    // eslint-disable-next-line no-console
    console.log(
      `[portfolio-api] listening on ${config.host}:${config.port} (${config.nodeEnv})`,
    );
  });
}

// Only auto-start when run directly (not when imported by tests).
if (require.main === module) {
  start();
}
