import fs from "node:fs";
import path from "node:path";
import express, { type Express } from "express";
import { config } from "./portfolio-backend-repo/src/config/env";
import { healthRouter } from "./portfolio-backend-repo/src/routes/health";
import {
  errorHandler,
  notFoundHandler,
} from "./portfolio-backend-repo/src/middleware/errorHandler";

async function createServer(): Promise<Express> {
  const app = express();

  // Minimal, privacy-conscious operational logging: method + path only.
  app.use((req, _res, next) => {
    // eslint-disable-next-line no-console
    console.log(`[portfolio-api] ${req.method} ${req.path}`);
    next();
  });

  // Backend API routes
  app.use("/api", healthRouter);
  app.use("/api", notFoundHandler);

  if (config.nodeEnv !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: "spa",
    });

    // HMR is disabled in this environment; serve Vite's client helper with
    // WebSocket transport connect() disabled so the browser never logs failed
    // HMR socket attempts while preserving updateStyle/createHotContext exports.
    app.get("/@vite/client", async (_req, res, next) => {
      try {
        const transformed = await vite.transformRequest("/@vite/client");
        if (!transformed) {
          next();
          return;
        }
        const safeCode = transformed.code.replace(
          "async connect(handlers) {",
          "async connect(_handlers) { return;",
        );
        res.status(200).type("application/javascript").send(safeCode);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const clientDir = path.resolve(__dirname, "client");
    const fallbackClientDir = path.resolve(process.cwd(), "dist/client");
    const staticDir = fs.existsSync(clientDir) ? clientDir : fallbackClientDir;

    app.use(express.static(staticDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(staticDir, "index.html"));
    });
  }

  app.use(errorHandler);

  return app;
}

async function start(): Promise<void> {
  const app = await createServer();

  app.listen(config.port, config.host, () => {
    // eslint-disable-next-line no-console
    console.log(
      `[portfolio-app] listening on ${config.host}:${config.port} (${config.nodeEnv})`,
    );
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("[portfolio-app] failed to start server", err);
  process.exit(1);
});
