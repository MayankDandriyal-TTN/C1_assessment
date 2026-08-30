# AI Prompts – Test Data

## Entry 1 — Unique user generation

**Prompt:**
> Create a generateUniqueUser() function for Playwright tests that avoids email collisions on repeated runs. Use India address matching the recorded codegen flow.

**AI Response Summary:**
- `generateUniqueUser()` with `qa.assessment+{timestamp}@test.com`, password `Z98nb7k6939z@123`, country `IN`, postal `226022`, house `76`.

**Validation Notes:**
- Tested registration against live API — 201 response. Removed faker-generated US addresses that caused checkout validation failures.

---

## Entry 2 — Recorded user dataset

**Prompt:**
> Create getRecordedUserDataset() based on my codegen recording (Zubair, India address, same password pattern) with unique email per run.

**AI Response Summary:**
- Static name/address fields with dynamic email stamp. Used in `03_recordedE2EFlowTest.spec.js`.

**Validation Notes:**
- E2E test passes in ~27s when run standalone.

---

## Entry 3 — API invoice payload

**Prompt:**
> What is the correct invoice POST body for practicesoftwaretesting API? Include billing fields and cart_id.

**AI Response Summary:**
- Payload with billing_street, billing_city, billing_state, billing_country (TG), billing_postal_code, payment_method cash-on-delivery, cart_id, payment_details {}.

**Validation Notes:**
- Confirmed 201 response from `/invoices` endpoint. Payload stored in `API/testdata/invoicePayload.json`.
