# Requirement & Risk Analysis — Toolshop

**SUT (UI):** https://practicesoftwaretesting.com/  
**SUT (API):** https://api.practicesoftwaretesting.com  
**Scope:** Core QA — registration/login, cart/checkout (COD + invoice), matching API lifecycle

---

## Acceptance criteria (derived)

| ID | Layer | Requirement |
|----|-------|-------------|
| UI-AC1 | UI | User can register with valid details, log in, and verify profile information |
| UI-AC2 | UI | User can browse products, add items (update quantity), checkout with Cash on Delivery, and view generated invoice (Confirm ×2) |
| API-AC1 | API | New user can register, log in, obtain bearer token, and create a cart |
| API-AC2 | API | Authenticated user can retrieve products, add to cart, verify cart, and generate invoice with billing + `cart_id` |

---

## Risk analysis

| Risk | Likelihood | Impact | Mitigation in suite |
|------|------------|--------|---------------------|
| Duplicate email / weak login validation | Med | High | Manual + UI + API negatives |
| Country / address validation (`house_number`, ISO code) | High | High | India dataset (`IN`); incomplete-address regression |
| Out-of-stock products on live demo | High | High | Stock-aware product helpers; skip OOS |
| Invoice requires **double Confirm** | High | High | Smoke: confirm twice; regression: single confirm |
| Incomplete billing blocks payment silently | Med | Med | TC-UI-08 — proceed disabled |
| Live-site flakiness (`ERR_ABORTED`, slow load) | Med | Med | Navigation retry, `workers: 1`, 90s UI timeout |
| Wrong API field names (`cart_items` vs invented names) | Med | Med | Assert live response shape |
| Parallel registration collisions | Med | Med | Single worker |

---

## Traceability (requirement → tests)

| AC | Manual | UI automation | API automation |
|----|--------|---------------|----------------|
| UI-AC1 | TC-MAN-01…04 | TC-UI-01/02, 03, 04 | — (covered via API-AC1) |
| UI-AC2 | TC-MAN-05…08 | TC-UI-05…09 | — |
| API-AC1 | (mirrored in CSV auth risks) | — | API-AC1-01/02/03, 04, 05 |
| API-AC2 | (mirrored in CSV checkout risks) | — | API-AC2-01/02/03, 04, 05 |

---

## Smoke vs regression

| Tag | Intent | Examples |
|-----|--------|----------|
| `@smoke` | Critical happy path every change | Register/login, cart totals, COD + double confirm, API auth+cart+invoice, recorded E2E |
| `@regression` | Negatives / quirks | Duplicate email, wrong password, single confirm, incomplete address, missing billing / invalid `cart_id` |

**Suite size:** 8 manual, 8 UI, 6 API (within 5–8 per type guidance).

---

## Out of Core scope (logged, not expanded)

- Multi-language switcher, admin/rentals, full catalogue search matrix  
- See `exploratory-notes.md` for automation opportunities deferred from Core
