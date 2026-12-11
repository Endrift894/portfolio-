# portfolio-backend

Minimal Node.js + TypeScript backend for the personal AI/ML & Cloud
portfolio. Exposes `GET /api/health` only — see `docs/API_CONTRACTS.md`
for the full contract and `docs/BACKEND_README.md` for local setup.

## Importing this into Google AI Studio Build

Google AI Studio Build does not accept a `.zip` upload as an import
source — its only supported way to bring in existing code is
**Import from GitHub**. So this repo is laid out with `package.json` at
the root (not nested) specifically so AI Studio's GitHub import can
read and run it directly.

Steps:

1. **Push this repo to GitHub** (you'll need to do this part yourself,
   since pushing requires your own GitHub credentials):
   ```bash
   # from inside this folder, after unzipping it
   git init                       # if not already a git repo
   git add .
   git commit -m "Initial portfolio backend"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
   (If this ZIP already contains a `.git` folder, skip `git init` and
   just add your remote and push.)

2. **In Google AI Studio**, open Build mode.

3. Click the **`+` (Add files)** icon in the prompt input box and
   choose **Import from GitHub**.

4. Paste your repository URL and import it.

5. AI Studio's agent will read the project. At that point, treat it as
   an **audit step, not a rewrite step** — per
   `docs/INTEGRATION_NOTES.md`, this backend is a component meant to be
   merged with the Stitch-generated frontend into one app with one
   package manifest, not blindly replaced or run as a final standalone
   project.

## What's here vs. what's still missing

This repo is backend-only. It intentionally has no frontend — the
frontend is generated separately in Google Stitch per the project
plan. Importing this repo alone into AI Studio lets you verify the
backend builds and the `/api/health` route works on the platform, but
the real merge (Stitch export + this backend + one reconciled
`package.json`) still needs to happen before this is a complete app.
See `docs/INTEGRATION_NOTES.md` for the full merge plan.

## Full documentation

- [`docs/BACKEND_README.md`](docs/BACKEND_README.md) — setup, run, build
- [`docs/API_CONTRACTS.md`](docs/API_CONTRACTS.md) — implemented endpoints
- [`docs/SECURITY.md`](docs/SECURITY.md) — secrets, errors, logging, validation
- [`docs/INTEGRATION_NOTES.md`](docs/INTEGRATION_NOTES.md) — Stitch/AI Studio merge plan
- [`docs/TESTING.md`](docs/TESTING.md) — commands and observed results
