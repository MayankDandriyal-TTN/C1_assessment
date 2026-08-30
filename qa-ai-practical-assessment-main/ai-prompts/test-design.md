# AI Prompts – Test Design

## Entry 1 — Manual test cases from ACs

**Prompt:**
> Generate 8 manual test cases for AC1 and AC2 covering smoke and regression. Output as CSV columns: Test ID, AC, Type, Category, Module, Scenario, Steps, Expected, Priority, Status.

**AI Response Summary:**
- Produced TC-MAN-01 through TC-MAN-08 covering register, login, cart, checkout, negatives.

**Validation Notes:**
- Reviewed steps against live app form fields. Added house_number and country code IN to registration steps.

---

## Entry 2 — UI automation scenario mapping

**Prompt:**
> Map AC1/AC2 to Playwright UI test cases with @smoke and @regression tags following existing PrismStructure pattern.

**AI Response Summary:**
- TC-UI-01/02 smoke (register+login), TC-UI-03/04 regression (duplicate email, wrong password).
- TC-UI-05/06 smoke (cart, checkout+invoice), TC-UI-07/08 regression (single confirm, incomplete address).

**Validation Notes:**
- Verified tag grep commands work: `npm run test:smoke`, `npm run test:regression`.

---

## Entry 3 — API test scenario design

**Prompt:**
> Design API tests for register, login, cart creation, add product, and invoice generation using Playwright request fixture.

**AI Response Summary:**
- API-AC1: register, login, token, create cart; negatives for duplicate email and wrong password.
- API-AC2: get products, add to cart, verify cart, generate invoice; negatives for missing billing field and invalid cart_id.

**Validation Notes:**
- Fixed cart assertion to use `cart_items` after inspecting live API response JSON.
