# AI Prompts – Automation and Debugging

## Entry 1 — Codegen to POM conversion

**Prompt:**
> (Pasted full Playwright codegen script for register → shop → checkout flow.) Analyze this and update the project to make it run using Page Object Model.

**AI Response Summary:**
- Identified missing `house_number`, wrong country selection, missing `proceed-2`, wrong payment selectOption value.
- Created `03_recordedE2EFlowTest.spec.js` and updated all page objects.

**Validation Notes:**
- Major fix: country `selectOption('IN')` not label. Registration and checkout both depend on this.

---

## Entry 2 — Checkout proceed-3 disabled

**Prompt:**
> Tests fail at proceed-3 — button stays disabled. Screenshot shows house_number empty but street/city/state filled.

**AI Response Summary:**
- Fill order matters: postal code first, then street/city/state, then house_number last. Tab to trigger validation.

**Debugging Outcome:**
- Updated `checkoutPage.fillBillingAddress()` fill order. TC-UI-06 and TC-UI-09 pass after fix.

---

## Entry 3 — API cart_items vs cart_products

**Prompt:**
> API-AC2 test fails: expected cart_products length > 0 but received 0.

**AI Response Summary:**
- Live API returns `cart_items` array, not `cart_products` or `items`.

**Debugging Outcome:**
- One-line fix in `02_invoiceTest.spec.js`. API smoke test passes.

---

## Entry 4 — Network ERR_ABORTED on navigation

**Prompt:**
> Tests flaky with net::ERR_ABORTED on page.goto to /auth/register.

**AI Response Summary:**
- Add retry logic in WebUtils.goto() with 3 attempts and backoff. Set workers: 1 to avoid parallel registration conflicts.

**Debugging Outcome:**
- Reduced flakiness significantly. Occasional live-site timeouts still possible.

---

## Entry 5 — Out of stock products break cart suite

**Prompt:**
> check what is failing and why — then handle out of stock products so cart/checkout tests stay stable.

**AI Response Summary:**
- Failures threw `No in-stock product found`; preferred names matched OOS cards (e.g. Pliers). Added stock-aware listing filter and helpers.

**Debugging Outcome:**
- `openFirstInStockProduct` / `openAnotherInStockProduct` / `openInStockProductByName` skip “Out of stock”; cart tests pass against live inventory.

---

## Entry 6 — Headed flaky timeouts and empty cart

**Prompt:**
> fix flaky timeouts and cart navigation; keep SLOW_MO optional.

**AI Response Summary:**
- Raise UI timeout, drop default slowMo, wait for cart badge after add, SPA cart click with `/checkout` fallback, wait for register form.

**Debugging Outcome:**
- Full headed UI suite passed 8/8; full suite 14/14 with refreshed HTML report.

