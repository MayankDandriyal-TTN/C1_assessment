# Defect Report / Root Cause Analysis

**Application:** Practice Software Testing Toolshop (demo)  
**Note:** Several findings are intentional training quirks of the demo app; still documented as defects/risks for assessment evidence.

---

## DEF-01 — Invoice requires double Confirm

| Field | Detail |
|-------|--------|
| **Severity** | Medium (blocks invoice if tester clicks once) |
| **Module** | Checkout → Payment |
| **Steps** | Complete COD checkout → click **Confirm** once |
| **Actual** | Invoice / “Payment was successful” not shown |
| **Expected** | One confirm would normally complete payment |
| **Root cause** | App behaviour (documented in assessment): Confirm must be pressed **twice** |
| **Evidence** | TC-UI-07 (regression) asserts single confirm does not succeed; TC-UI-06/09 use double confirm |
| **Status** | Accepted quirk — automated both paths |

---

## DEF-02 — Preferred catalogue products often Out of stock

| Field | Detail |
|-------|--------|
| **Severity** | High for automation stability |
| **Module** | Home / product listing |
| **Steps** | Open home; try add “Pliers” / “Combination Pliers” |
| **Actual** | Cards show **Out of stock**; Add to cart disabled |
| **Expected** | Stable in-stock demo products for happy-path tests |
| **Root cause** | Live demo inventory; stock flips over time |
| **Fix in tests** | `ProductsPage` skips OOS cards; prefers in-stock names; `openAnotherInStockProduct` / `openInStockProductByName` |
| **Status** | Mitigated in automation |

---

## DEF-03 — Registration country select by label hangs / fails

| Field | Detail |
|-------|--------|
| **Severity** | High (blocks registration) |
| **Module** | `/auth/register` |
| **Steps** | `selectOption({ label: 'India' })` or similar |
| **Actual** | Long wait / timeout; form may not submit correctly |
| **Expected** | Country selectable by visible name |
| **Root cause** | Control expects **ISO country code** (e.g. `IN`), not display label |
| **Fix** | `registerPage` / test data use `country: 'IN'` |
| **Status** | Fixed in automation |

---

## DEF-04 — `proceed-3` stays disabled when house number empty / wrong fill order

| Field | Detail |
|-------|--------|
| **Severity** | Medium |
| **Module** | Checkout → Billing address |
| **Steps** | Fill street/city/state but leave `house_number` empty or fill house too early |
| **Actual** | Proceed to payment disabled |
| **Expected** | Clear validation messaging (demo may only disable button) |
| **Root cause** | Client-side validation requires `house_number` (and related fields); fill order / blur matters |
| **Fix** | `checkoutPage.fillBillingAddress` — postal → address → house last + Tab; TC-UI-08 covers incomplete address |
| **Status** | Mitigated + regression covered |

---

## DEF-05 — Intermittent navigation timeout on first page load

| Field | Detail |
|-------|--------|
| **Severity** | Low–Medium (flaky) |
| **Module** | Global navigation |
| **Steps** | Headed run; first `goto('/auth/register')` or home |
| **Actual** | Test timeout / `ERR_ABORTED` / slow `domcontentloaded` |
| **Expected** | Reliable load within default timeout |
| **Root cause** | Live site latency + headed cold start; former `slowMo: 300` amplified risk |
| **Fix** | `WebUtils.goto` retries (30s/attempt); UI timeout 90s; `SLOW_MO` opt-in; navigation/action timeouts in config |
| **Status** | Mitigated |

---

## DEF-06 — API cart assertion field name mismatch

| Field | Detail |
|-------|--------|
| **Severity** | Low (test defect, not product) |
| **Module** | API cart verify |
| **Steps** | Assert `cart_products.length > 0` |
| **Actual** | Always 0 / undefined |
| **Expected** | Items present after add |
| **Root cause** | Live API returns **`cart_items`**, not `cart_products` |
| **Fix** | Updated API-AC2 assertion |
| **Status** | Fixed |

---

## Summary

| ID | Type | Handled by |
|----|------|------------|
| DEF-01 | App quirk | TC-UI-06/07/09 |
| DEF-02 | Env/data | Stock-aware product helpers |
| DEF-03 | App contract | Country code in data/POM |
| DEF-04 | Validation | Checkout fill + TC-UI-08 |
| DEF-05 | Env flake | Retries + timeouts |
| DEF-06 | Test bug | API assertion fix |
