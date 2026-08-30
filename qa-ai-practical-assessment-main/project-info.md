# Project Info — QA GenAI Assessment

**Primary AI Tool(s) Used:** Cursor (Auto / Composer)  
**Application Under Test:** Practice Software Testing Toolshop — Checkout & Application Flow  
**Assessment Start Date:** 5 August 2026  
**Submission Date:** 6 August 2026

---

## Project Summary

This project tests the Toolshop e-commerce application (UI) and its REST API. Coverage includes user registration/login (AC1), end-to-end purchase with Cash on Delivery and invoice generation (AC2), and corresponding API flows for authentication, cart management, and invoice creation. Automation uses Playwright with a Page Object Model.

---

## Tools Used

| Category | Tool |
|----------|------|
| Browser automation | Playwright 1.x (Chromium) |
| API automation | Playwright `request` fixture |
| Test data | @faker-js/faker |
| AI assistant | Cursor IDE |
| Version control | Git / GitHub |
| Reports | Playwright HTML + JSON reporter |

---

## 1. Providing Context to AI

- Shared the **assessment document** (AC1/AC2, SUT URLs, submission structure).
- Pasted **Codegen recording** of the live registration → checkout flow as the source of truth for locators and steps.
- Pointed AI to **existing POM conventions** (POManager, page objects, `@smoke` / `@regression` tags).
- Instructed AI to **inspect live DOM** when selectors failed (registration form uses `house_number`, country codes, not labels).

---

## 2. Requirement Analysis

- Derived **AC1 (UI):** Register → Login → Verify profile.
- Derived **AC2 (UI):** Browse → Cart → Checkout (proceed-1/2/3) → COD → Double confirm → Invoice.
- Derived **AC1 (API):** Register → Login → Bearer token → Create cart.
- Derived **AC2 (API):** Get products → Add to cart → Verify `cart_items` → Generate invoice.
- Identified **risk areas:** duplicate email, wrong password, incomplete billing address, invalid cart_id, missing billing fields.

---

## 3. Test Planning & Strategy

| Layer | Smoke | Regression |
|-------|-------|------------|
| Manual (CSV) | Happy-path register, login, checkout | Duplicate email, wrong password, incomplete address |
| UI automation | TC-UI-01, 05, 06, 09 | TC-UI-03, 04, 07, 08 |
| API automation | API-AC1-01/02/03, API-AC2-01/02/03 | API-AC1-04/05, API-AC2-04/05 |

**Approach:** Small focused suites (5–8 per type), unique test data per run, single worker to avoid registration collisions on live site.

---

## 4. Manual Test Case Design

Manual cases documented in `FunctionalTestCase.csv` covering:
- Functional: registration, login, cart, checkout, invoice
- Negative: duplicate email, invalid password, incomplete address
- Edge: single vs double confirm for invoice generation

---

## 5. Automation Design

- **Framework:** Playwright JavaScript with Prism POM pattern.
- **Structure:** `UI/pageobjects/`, `API/pageobjects/`, `tests/UI Test/`, `tests/API Test/`.
- **Utilities:** `commonUtils/utils.js` for unique users; `WebUtils` for navigation retry.
- **Tags:** `@smoke` and `@regression` for selective execution.
- **Config:** `workers: 1`, UI timeout 90s, navigation/action timeouts set; optional `SLOW_MO` for headed demos (off by default).

---

## 6. Validating & Refining AI Output

- Ran tests after each AI change; rejected incorrect selectors (e.g. `product-line`, country by label `Netherlands`).
- Verified against **live app**: `house_number` required, country code `IN`, checkout `proceed-1/2/3` sequence.
- Fixed API assertion: cart items returned as `cart_items`, not `cart_products`.
- Updated duplicate-email assertion to check message text: *"already exists"*.

---

## 7. Test Data Strategy

- `generateUniqueUser()` — unique email per run (`qa.assessment+{timestamp}@test.com`).
- India address: `IN`, postal `226022`, house `76`, Lucknow.
- Password meets app rules: `Z98nb7k6939z@123`.
- API invoice payload in `API/testdata/invoicePayload.json`.

---

## 8. Debugging with AI

- **Registration timeout:** Country `selectOption({ label })` hung 30s → switched to country code `IN`.
- **Checkout blocked:** `proceed-3` disabled because `house_number` empty → fixed fill order (postal → house last).
- **Login failure:** Parallel workers caused duplicate registration conflicts → `workers: 1`.
- **Network flakiness:** Added `WebUtils.goto()` retry on `ERR_ABORTED`.
- **Out of stock / empty cart flakes:** Stock-aware product openers; wait for cart quantity badge; SPA cart navigation with fallback.
- See `defect-rca.md` and `exploratory-notes.md` for full notes.

---

## 9. Information NOT Shared with AI

- No real personal credentials or production secrets.
- No internal company URLs, VPN details, or client data.
- Used disposable test emails only.

---

## 10. Reusing This Workflow in Real Projects

1. Start with **requirements/ACs** → AI-assisted risk & scenario list.
2. Record or inspect **live DOM** before trusting generated selectors.
3. Build **POM layer first**, then thin spec files.
4. Keep **prompt history** in `ai-prompts/` for team learning.
5. Run **smoke on every change**, full regression before release.
6. Commit **execution evidence** with each milestone.

---

## Related assessment artifacts

| File | Purpose |
|------|---------|
| `requirement-risk-analysis.md` | AC → risk → test traceability |
| `tool-workflow.md` | Cursor model strategy & iterative AI workflow |
| `exploratory-notes.md` | Exploration notes + automation opportunities |
| `defect-rca.md` | Defects / quirks and root causes |
| `ai-prompts/` | Prompt history with validation notes |
| `.cursor/rules/` | Persistent Cursor project rules |
