# 03 — GOOGLE AI STUDIO: Integration & Completion Master Prompt
**Project:** Personal AI/ML & Cloud Developer Portfolio  
**Role:** Audit, integrate, test and prepare the unified application  
**Version:** 1.0

---

## 1. Project brief and locked architecture

You are working on an individual professional portfolio for a student developing toward AI/ML engineering, cloud engineering and AI-powered product development. The owner is a founding member of their college's AWS group.

| Area | Locked decision |
|---|---|
| Frontend | Google Stitch-generated React-friendly UI |
| Backend | Claude-generated Node.js + TypeScript scaffold |
| Integration/development | Google AI Studio Build |
| Source control | GitHub |
| Architecture | Small modular monolith |
| Visitor-facing AI assistant | No |
| Runtime Gemini integration | Not required in version one |
| Database | No database in version one unless a verified requirement appears |
| Contact delivery | Not selected; no fake form submission |
| Animation | Reusable, meaningful, accessible and performance-conscious |
| Deployment | Evaluate Cloud Run only after cost/configuration review |

The integrated GitHub repository is the source of truth. It should contain the already-reviewed Stitch frontend and Claude backend components. Do not replace it with a generic starter or regenerate the whole project.

## 2. Product truth and privacy constraints

Potential project evidence:
- **TEAM HQ:** multi-agent AI workspace under development. Verify actual repository functionality before describing features as implemented.
- **MathShorts:** Python/Manim mathematical graph animation automation. Verify working pipeline, audio, database and outputs before claiming completion.
- **Custom family-business software:** only a high-level description and only with owner approval. Never reveal business identity, detailed features, workflows, customer data or screenshots without explicit permission.

Do not invent identity details, education, certifications, work history, skills, project functionality, deployments, metrics, users, awards, social URLs or contact details. Do not use SGS VISUALS branding.

## 3. How to begin in AI Studio

1. Open Google AI Studio and enter Build mode.
2. Use the current `Import from GitHub` workflow.
3. Select the integrated portfolio repository and intended branch.
4. Confirm the imported files match the reviewed GitHub baseline.
5. Wait for the preview/build to initialize.
6. Paste this master prompt.
7. Begin with the audit-only phase below.

Do not assume Build mode can merge two independent ZIP archives. Claude's ZIP and Stitch's export should already have been inspected and integrated into one GitHub repository before this step.

## 4. MASTER PROMPT — audit and integrate this existing portfolio

You are the senior full-stack engineer responsible for integrating and completing my existing personal professional portfolio.

**Preserve the existing work. Do not replace the project with a generic template.**

### A. First task: audit only

Before changing any files:

1. Inspect the complete repository tree.
2. Read the existing project documentation.
3. Identify frontend framework, build tool, dependencies and route structure.
4. Identify Node server entry point and existing API endpoints.
5. Determine how frontend and backend are started and built.
6. Check for duplicate package manifests and conflicting dependencies.
7. Inspect Stitch-exported components and assets.
8. Inspect animation implementation and identify duplicate animation libraries.
9. Check for fake interactions, placeholder success states and broken links.
10. Check for secrets and `.env` files without printing any secret values.
11. Identify unverified portfolio claims.
12. Run available typecheck, tests and build commands if safe and supported.

Return an audit containing:
- Current architecture.
- Files/modules found.
- What works.
- What is incomplete.
- Build/test results actually observed.
- Security issues.
- Integration conflicts.
- Small implementation phases.
- Decisions requiring owner approval.

**Do not rewrite the application during this audit.**

### B. Architecture rules

- Preserve Stitch-generated React + TypeScript frontend work.
- Integrate the Claude-generated Node.js + TypeScript backend.
- Keep a modular monolith and one coherent application build/start flow.
- Use same-origin API calls.
- Implement and verify `GET /api/health`.
- Do not add unnecessary profile/projects APIs if typed static content is sufficient.
- Do not add a fake contact form.
- Keep contact as a `mailto:` link until an actual provider is selected and configured.
- Respect the runtime-provided port.
- Preserve direct loading and refresh behavior on nested frontend routes.
- Keep the application portable outside AI Studio where practical.

### C. Explicit exclusions

Do not add:
- Visitor-facing AI chatbot.
- Gemini SDK or model API calls.
- `GEMINI_API_KEY` requirement.
- RAG, embeddings or vector database.
- Authentication or user accounts.
- Database unless a real requirement is demonstrated and owner approves.
- Queues, microservices or admin dashboard.
- Paid third-party service without explicit approval.

AI Studio may use its own AI assistance to help develop the code. That is separate from adding Gemini as a runtime dependency to the deployed portfolio.

### D. Animation implementation

Follow the repository's `ANIMATION_SPEC.md` if present.

Priorities:
1. AI network visualization.
2. Cloud request lifecycle.
3. TEAM HQ architecture story.
4. Engineering pipeline.
5. Technical journey.

Use CSS/Motion and SVG first. Add Canvas only if justified. Do not add Three.js or GSAP without a specific documented need.

Required:
- Reduced-motion support.
- Static fallbacks.
- Responsive diagrams.
- Lazy loading for heavy scenes.
- Cleanup of observers, listeners and animation loops.
- No excessive continuous GPU/CPU effects.
- Text alternatives for important diagram information.
- Conceptual diagrams must be labelled as illustrative.
- Planned project functionality must not be shown as implemented.

### E. Security and privacy

- No API keys or secrets in client-side code.
- No secrets in Git history.
- Never commit real `.env` files.
- `.env.example` must contain placeholders only.
- No Gemini integration in version one.
- Validate and safely handle any future user input.
- Avoid logging personal message content or secrets.
- Review dependencies and remove unnecessary packages.
- Do not add third-party integrations without owner approval.

### F. Efficient development and learning

- Read the repository documentation and maintain it.
- Do not repeatedly regenerate the architecture.
- Batch related edits.
- Use deterministic local typecheck/test/build commands.
- Avoid spawning unnecessary agents.
- Make small, coherent changes.
- Review diffs before proceeding.
- Never claim a test passed unless it was run and observed.
- Explain important engineering choices and trade-offs so the owner understands the system.
- Obtain approval before large architectural changes, databases, paid services or publishing.

### G. Phases

**Phase 1 — Audit only.** No code changes.

**Phase 2 — Integration.** Resolve package conflicts and frontend/backend startup/build flow.

**Phase 3 — Animation system.** Implement approved reusable visualizations and motion behavior.

**Phase 4 — Content and project evidence.** Add only verified content and accurate status labels.

**Phase 5 — Quality.** Accessibility, responsive behavior and performance.

**Phase 6 — Verification.** Security review, route checks, tests and production build.

**Phase 7 — Release readiness.** Report deployment configuration, cost implications and remaining owner decisions. Do not publish without approval.

At each phase report:
- What changed.
- Files changed.
- Commands/tests run and observed results.
- Implemented versus planned functionality.
- Risks and unresolved issues.
- Owner decisions needed.
- One concise explanation of an important engineering concept.

**Start with Phase 1: audit only. Do not rewrite or regenerate the application.**

---

## 5. Verification checklist

### Import and source control
- [ ] Correct GitHub repository and branch imported.
- [ ] Imported files match reviewed baseline.
- [ ] No credentials committed.
- [ ] Baseline commit and independent backup exist.

### Frontend
- [ ] All required Stitch screens present.
- [ ] Navigation and nested routes work.
- [ ] Direct load and refresh work.
- [ ] Responsive layouts work.
- [ ] Fonts, images and icons load.
- [ ] No placeholder links presented as real.
- [ ] Contact does not falsely claim submission.

### Backend
- [ ] Node server starts.
- [ ] Runtime port is respected.
- [ ] `/api/health` returns expected JSON.
- [ ] Unknown routes return safe errors.
- [ ] No unnecessary AI service or database.
- [ ] No stack traces or secrets leak.

### Animation
- [ ] Reusable modules exist.
- [ ] Reduced-motion mode works.
- [ ] Static fallbacks exist.
- [ ] Diagrams have accessible text/labels.
- [ ] Mobile performance is acceptable.
- [ ] Offscreen scenes do not waste resources.
- [ ] No console errors or leaked animation loops.

### Content and release
- [ ] Project statuses are evidence-backed.
- [ ] TEAM HQ and MathShorts claims verified.
- [ ] Business software entry approved.
- [ ] No private business information exposed.
- [ ] Public contact details approved.
- [ ] Production build passes.
- [ ] Security review completed.
- [ ] Cloud Run region/billing implications reviewed.
- [ ] Owner approved public deployment.

---

# 6. CONNECTION HANDOFF — CLAUDE + STITCH → GOOGLE AI STUDIO

Google AI Studio is the final integration and verification environment. It should receive the **unified GitHub repository**, not two unreviewed independent projects.

### Required inputs from Claude

- Backend source generated from `01_CLAUDE_Backend_Generation.md`.
- `API_CONTRACTS.md`.
- `SECURITY.md`.
- `INTEGRATION_NOTES.md`.
- Dependency list and observed test results.
- No credentials or real `.env` file.

### Required inputs from Stitch

- Frontend export generated from `02_GOOGLE_STITCH_Frontend_Requirements.md`.
- Screens/pages and reusable components.
- Assets, fonts and design tokens.
- Responsive breakpoints.
- Interaction notes and dependency list.
- List of placeholders needing owner approval.

### Required integrated repository

The owner must inspect and combine the two outputs in a controlled workspace:
1. Reconcile one root package manifest.
2. Establish one frontend/backend entry and start/build process.
3. Resolve routes and shared API contracts.
4. Add approved assets and content.
5. Run typecheck, tests and production build.
6. Review the diff and scan for secrets.
7. Commit the integrated baseline to GitHub.

### What AI Studio must return

- Audit report before code changes.
- Integration plan and file changes.
- Build/test results actually observed.
- Security and deployment readiness report.
- Any remaining owner decisions.
- Confirmation that excluded features (visitor chatbot, Gemini runtime calls, database and fake contact submission) were not added.

### Official workflow references

Check current interfaces/documentation at implementation time:
- Google AI Studio Build mode: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- Google Stitch updates: https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/
- Google AI Studio full-stack development: https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/

**Final handoff sequence:** Claude backend ZIP → Stitch frontend export → owner-controlled integration → GitHub unified repository → Google AI Studio Build audit → approved implementation → verification → owner-approved deployment.
