/**
 * Centralized runtime configuration.
 *
 * Only reads non-secret, operational values. This project does not
 * define or require any secret environment variables in version one
 * (no database, no auth, no third-party API keys, no Gemini/AI SDKs).
 */

const DEFAULT_PORT = 3000;

function parsePort(rawPort: string | undefined): number {
  if (!rawPort) {
    return DEFAULT_PORT;
  }

  const parsed = Number.parseInt(rawPort, 10);

  if (Number.isNaN(parsed) || parsed <= 0 || parsed > 65535) {
    // Never crash on a bad PORT value; fall back safely and let the
    // operational logs (not secrets) reflect what actually happened.
    return DEFAULT_PORT;
  }

  return parsed;
}

export const config = {
  /**
   * The platform (e.g. Google AI Studio Build / Cloud Run) injects PORT
   * at runtime. We must respect it rather than hard-coding a port.
   */
  port: parsePort(process.env.PORT),

  /**
   * Bind to all interfaces so the process is reachable inside containers
   * and managed runtimes (Cloud Run, AI Studio's server-side runtime).
   * Binding to "localhost" only would make the service unreachable there.
   */
  host: "0.0.0.0",

  /**
   * Informational only — never used to gate secret-bearing behavior,
   * since this backend has no secrets in version one.
   */
  nodeEnv: process.env.NODE_ENV ?? "development",
};
