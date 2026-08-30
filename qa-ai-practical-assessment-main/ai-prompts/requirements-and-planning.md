# AI Prompts – Requirements and Planning

## Entry 1 — Understand assessment scope

**Prompt:**
> Analyze the QA GenAI assessment document. List AC1 and AC2 for UI and API. What deliverables are required in the GitHub repo?

**AI Response Summary:**
- Identified UI AC1 (register/login) and AC2 (E2E purchase + invoice).
- Identified API AC1 (auth + cart) and AC2 (products + invoice).
- Listed required repo structure: FunctionalTestCase.csv, PrismStructure, project-info.md, readme.md, ai-prompts/, execution reports.

**Validation Notes:**
- Cross-checked against assessment PDF/email. Confirmed double-confirm invoice behaviour is a known app quirk.

---

## Entry 2 — Risk analysis for Toolshop

**Prompt:**
> For practicesoftwaretesting.com, what are the main testing risks for registration and checkout flows?

**AI Response Summary:**
- Duplicate email registration, password validation rules, address field requirements (house_number, country code).
- Checkout multi-step flow (proceed-1/2/3), COD payment, invoice requires two confirm clicks.
- Live site network flakiness and Cloudflare protection.

**Validation Notes:**
- Confirmed risks by running Playwright against live site. Added `workers: 1` and navigation retry.

---

## Entry 3 — Test plan smoke vs regression

**Prompt:**
> Create a test plan splitting Toolshop tests into @smoke and @regression. Max 5-8 tests per type.

**AI Response Summary:**
- Smoke: happy-path register, login, cart, COD checkout, API auth+cart+invoice.
- Regression: duplicate email, wrong password, single confirm, incomplete address, invalid API payloads.

**Validation Notes:**
- Mapped each scenario to TC-UI-xx and API-ACx-xx IDs in automation specs.

---

## Entry 4 — Requirement → risk → test traceability

**Prompt:**
> Create requirement-risk-analysis.md that maps UI/API AC1–AC2 to risks and to manual/UI/API test IDs. Keep Core suite at 5–8 cases per type.

**AI Response Summary:**
- Traceability table (AC → TC-MAN / TC-UI / API-AC), risk matrix (OOS, double confirm, country code, live flakiness), smoke vs regression summary.

**Validation Notes:**
- Cross-checked counts: 8 manual, 8 UI, 6 API. Deferred search/admin/language to exploratory-notes out-of-scope list.
