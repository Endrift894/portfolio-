# Integration Notes — Claude backend → Stitch frontend → Google AI Studio Build

This document explains how `portfolio-backend/` is meant to join the
Stitch-generated frontend and the final Google AI Studio Build
project. It is written for whoever (owner or AI Studio's agent)
performs the merge.

## What this package is, and isn't

This package is a **small, self-contained backend component** meant to
be inspected and merged into a single integrated application — it is
**not** a second application and should not replace an imported
Stitch/AI Studio project wholesale.

## Current (verified) facts about the target platform

Based on Google's current published documentation for AI Studio Build
mode:

- Web apps built in AI Studio Build typically consist of a React
  frontend plus a **Node.js server-side runtime** with Express-like
  routing, managed together as one project.
- The server-side runtime is where `PORT` is injected and where
  secrets would be handled via AI Studio's Secrets Management, if any
  were needed (none are needed by this backend).
- AI Studio supports two-way GitHub sync and deployment to Cloud Run.

These are documented platform behaviors, not implementation details
this backend assumes beyond "respect `PORT`, bind `0.0.0.0`, serve
plain Node.js after a `tsc` build." The exact generated file layout
AI Studio produces for a given project (e.g. exact folder names for
its own server code) was not independently verified against a live
AI Studio project during this generation step — AI Studio's own
audit phase (per the master prompt's Phase 1) should confirm whether
any path adjustment is needed when merging.

## Expected frontend adaptation (not performed here)

Stitch is not guaranteed to export a ready-to-run React/TypeScript
application. Whoever merges the two outputs should expect to:

- Normalize Stitch's exported assets/components into the eventual
  app's actual frontend source tree.
- Point any frontend API calls at the same-origin path `/api/health`
  (no CORS configuration is included here, since same-origin calls do
  not require it — if the merged app ends up serving frontend and
  backend from different origins, CORS will need to be added
  deliberately, not assumed).
- Confirm Stitch has not invented additional API routes or fake form
  submissions — per the handoff contract, it should not have.

## Package manifest strategy

- `server/package.json` is a **standalone manifest scoped to this
  backend only** — it is intentionally not merged into any root
  manifest automatically.
- When integrating: the root (merged) application should have **one**
  package manifest and **one** start/build flow. The dependencies
  listed in `server/package.json` (just `express` at runtime) should
  be merged into that root manifest's `dependencies`, and the dev
  dependencies (`typescript`, `tsx`, `vitest`, `supertest`, type
  packages) into its `devDependencies`.
- Do not simply copy `server/package.json` over an existing root
  manifest — that would silently drop whatever Stitch/AI Studio's
  generated frontend already depends on.

## Health route stability

- The path `GET /api/health` is the one piece of this backend's
  contract that downstream stages should treat as stable. Do not
  rename it during integration without updating `API_CONTRACTS.md`
  and any frontend reference to it.

## Portability outside AI Studio

This backend was deliberately kept framework-light (just Express) and
uses standard `tsc` compilation plus a plain `node dist/index.js`
start command, so it runs the same way locally, in a generic container,
or inside AI Studio's Node runtime — no AI Studio-specific API calls
are used anywhere in the source.

## Remaining integration tasks (not done by Claude)

1. Owner reviews this ZIP and its documentation.
2. Stitch generates the frontend independently.
3. Owner exports Stitch's code/assets.
4. Someone (owner or AI Studio's agent) merges this backend's
   `server/src/` into the integrated app and reconciles one root
   package manifest, per the strategy above.
5. Commit the merged result to GitHub.
6. Import the GitHub repo into AI Studio Build, which should perform
   an audit-only pass before any rewriting, per the master prompt.
