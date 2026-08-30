# AI Prompts – Documentation and Summary

## Entry 1 — README creation

**Prompt:**
> Create readme.md for the assessment repo with setup, run commands for smoke/regression, report paths, and folder structure.

**AI Response Summary:**
- Full readme with prerequisites, npm scripts table, test coverage matrix, report locations.

**Edits Made:**
- Added `--headed` and `--ui` debug commands. Documented known double-confirm invoice behaviour.

**Reason for Edits:**
- Assessment requires executable instructions without manual intervention beyond setup.

---

## Entry 2 — project-info.md

**Prompt:**
> Write project-info.md covering all 10 AI workflow points from the assessment rubric.

**AI Response Summary:**
- Structured document with context, requirement analysis, planning, validation, test data, debugging, security, reuse.

**Edits Made:**
- Added specific examples from this project (house_number fix, cart_items, WebUtils retry).

**Reason for Edits:**
- Evaluators want evidence of real iteration, not generic AI text.

---

## Entry 3 — Repository structure fix

**Prompt:**
> Help fix repository structure to match assessment rubric at repo root.

**AI Response Summary:**
- Nest automation under `PrismStructure/` subfolder. Add root-level CSV, project-info, readme, ai-prompts/, execution-reports.

**Edits Made:**
- Used `git mv` to preserve history. Created all missing deliverable files.

**Reason for Edits:**
- Submission template requires specific top-level layout for evaluator review.

---

## Entry 4 — tool-workflow, exploratory notes, defect RCA

**Prompt:**
> Check assessment gaps and add tool-workflow.md, exploratory notes, defect RCA, and Cursor rules without pushing.

**AI Response Summary:**
- Created workflow doc, exploration + automation opportunities, DEF-01…06 RCA, `.cursor/rules/playwright-prism.mdc`; updated readme/project-info links.

**Edits Made:**
- Kept language concrete to this repo’s real failures (double confirm, OOS, country code, cart_items).

**Reason for Edits:**
- Rubric values prompt validation and engineering judgment, not generic boilerplate.

---

## Entry 5 — Submission readiness polish

**Prompt:**
> Analyze this project against the assessment checklist and make it submission ready with iterative commits. Fix gaps only.

**AI Response Summary:**
- Gap: single squash commit on `main`; outdated `SETUP_NOTES.md` contradicted live-validated selectors; `npm run report` pointed at default report folder; missing dedicated AC→risk→TC doc.

**Edits Made:**
- Added `requirement-risk-analysis.md`; removed `SETUP_NOTES.md`; fixed report script path; updated dates/links in `project-info.md` / `readme.md`; rebuilt git history into phase commits.

**Reason for Edits:**
- Assessment explicitly scores iterative commits, traceability, and accurate run instructions — not one large dump commit.

