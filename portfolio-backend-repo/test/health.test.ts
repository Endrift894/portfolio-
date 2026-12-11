import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/index";

const app = createApp();

describe("GET /api/health", () => {
  it("returns 200 with the expected JSON body", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: "ok",
      service: "portfolio-api",
    });
  });

  it("never includes a stack trace, env values, or internal paths", async () => {
    const res = await request(app).get("/api/health");
    const raw = JSON.stringify(res.body);

    expect(raw).not.toMatch(/at [A-Za-z]+.*\(.*:\d+:\d+\)/); // stack-trace-like pattern
    expect(raw).not.toContain("/home/");
    expect(raw).not.toContain("process.env");
  });
});

describe("Unknown routes", () => {
  it("returns a generic 404 JSON body with no path echo or internals", async () => {
    const res = await request(app).get("/api/does-not-exist");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Not found" });
  });
});

describe("GET /api/health response shape", () => {
  it("rejects unsupported methods with a 404 (no route registered for them)", async () => {
    // There is no POST handler for /api/health; Express with no matching
    // route falls through to the notFoundHandler. This also verifies we
    // have not accidentally implemented an input-accepting route here.
    const res = await request(app).post("/api/health").send({ anything: true });

    expect(res.status).toBe(404);
  });
});

