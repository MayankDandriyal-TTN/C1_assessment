# Exploratory Testing Notes — Toolshop

**SUT:** https://practicesoftwaretesting.com/  
**API:** https://api.practicesoftwaretesting.com  
**Sessions:** Aug 2026 (manual browse + headed Playwright observation)

---

## Session focus

Charter: Explore registration, cart, checkout (COD), and invoice behaviour; note risks for smoke/regression design.

---

## Observations

| Area | Observation | Impact on testing |
|------|-------------|-------------------|
| Registration | `house_number` and country **code** (e.g. `IN`) required; label-based country select can hang | Manual + UI cases must use full address + code |
| Login | Duplicate email / wrong password return clear errors | Negative regression cases |
| Product listing | Some products show **Out of stock**; stock changes on live demo | Automation must skip OOS cards |
| Cart | Badge updates after add; empty cart hides Proceed | Wait for cart quantity before checkout |
| Checkout | Steps `proceed-1` → `proceed-2` → `proceed-3`; incomplete address disables proceed | UI-AC2 incomplete-address regression |
| Payment / invoice | **Confirm must be pressed twice** before invoice/success | Documented quirk; smoke vs single-confirm regression |
| Live site | Occasional slow first navigation / network abort | Navigation retry + longer UI timeout |
| API | Cart contents exposed as `cart_items`; invoice needs billing + `cart_id` | API assertions and payload design |

---

## Automation opportunities identified

| Opportunity | Priority | Covered in automation? |
|-------------|----------|------------------------|
| Register → login → profile verify | High | Yes — TC-UI-01/02 |
| Duplicate email / wrong password | High | Yes — TC-UI-03/04, API-AC1-04/05 |
| Multi-item cart + quantity update | High | Yes — TC-UI-05 |
| COD checkout + double confirm → invoice | High | Yes — TC-UI-06, API-AC2 |
| Single confirm does not finish invoice | Medium | Yes — TC-UI-07 |
| Incomplete billing blocks payment | Medium | Yes — TC-UI-08 |
| Full recorded E2E journey | Medium | Yes — TC-UI-09 |
| Search / filters / compare / favourites | Low | Partial (compare/fav in TC-UI-09 only) |
| Multi-language switcher | Low | Not automated (out of Core scope) |
| Admin / rentals flows | Low | Out of scope |

**Decision:** Cap Core at 5–8 cases per type (manual / UI / API). Stretch areas logged here for future work, not expanded into the Core suite.

---

## Smoke vs regression (from exploration)

- **Smoke:** Happy path register/login, cart, COD + double confirm, API auth+cart+invoice.
- **Regression:** Negatives and quirks (duplicate email, wrong password, single confirm, incomplete address, bad API payloads).

---

## Evidence links

- Manual cases: `FunctionalTestCase.csv`
- Defects / RCA: `defect-rca.md`
- Execution: `execution-reports/html-report/index.html`
