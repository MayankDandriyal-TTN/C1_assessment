# AI Tool Workflow — QA GenAI Assessment

**Primary tool:** Cursor (Auto / Composer by default; coding model only for automation + hard debugging)  
**SUT:** https://practicesoftwaretesting.com/ and https://api.practicesoftwaretesting.com  
**Framework:** Playwright (Prism POM) — JavaScript

---

## 1. How I use Cursor day-to-day

| Phase | Model strategy | Why |
|-------|----------------|-----|
| Requirements, risk, test plan, CSV, ai-prompts docs | Auto / lighter model | Planning & writing; save premium tokens |
| Page objects, specs, API helpers, failure debugging | Stronger coding model | Better Playwright/Prism quality |
| README tweaks, CSV edits, folder fixes | Auto | Small edits |

**Rule followed:** Auto for ~70% of work → coding model only for automation + hard debugging.

---

## 2. Context I give the AI

1. Assessment ACs (UI AC1/AC2, API AC1/AC2) and known quirk: **Confirm twice** for invoice.
2. Existing Prism conventions: `POManager`, `data-test` selectors, `@smoke` / `@regression`.
3. Live DOM / codegen recording when selectors are uncertain.
4. One task per chat (“Caveman” style) to keep prompts short and reusable in `ai-prompts/`.

---

## 3. Iterative workflow (how work actually evolved)

```
Requirements → Manual CSV → AI prompt log → UI POM → API layer →
Smoke run → Fix failures with AI → Full suite → Execution report → Docs
```

Examples of iteration (not one-shot generation):

- Country `selectOption({ label })` hung → switched to country code `IN` after live check.
- Checkout `proceed-3` stayed disabled → fill `house_number` last + Tab to trigger validation.
- API asserted `cart_products` → live response uses `cart_items`.
- Preferred products went **Out of stock** → stock-aware product selection helpers.
- Headed + `slowMo: 300` caused flaky 60s timeouts → optional `SLOW_MO`, 90s UI timeout, cart badge wait.

---

## 4. How I validate AI output

1. **Run the test** — never merge AI code without `npm run test:smoke` or the failing spec.
2. **Inspect live app/API** when AI invents selectors or field names.
3. **Reject** outputs that hardcode secrets, skip waits, or ignore POM structure.
4. **Record** Prompt → Response summary → Validation / Debugging outcome in `ai-prompts/`.

---

## 5. What I do not share with AI

- Real personal credentials or production secrets
- Internal company URLs, VPN, or client data
- Only disposable emails (`qa.assessment+…@test.com`)

---

## 6. Reuse on a real project

1. Paste ACs / tickets + risk notes into Cursor with repo conventions.
2. Draft smoke vs regression matrix (cap suite size).
3. Build POM + thin specs; generate data via faker/unique helpers.
4. Debug with screenshots/traces; keep prompt history for the team.
5. Commit in small slices so reviewers see evolution (docs → cases → automation → evidence).

---

## Related artifacts

| File | Purpose |
|------|---------|
| `requirement-risk-analysis.md` | AC → risk → test mapping |
| `project-info.md` | Part A answers (context, planning, validation, reuse) |
| `ai-prompts/*.md` | Full prompt history with validation notes |
| `exploratory-notes.md` | Session notes & automation opportunities |
| `defect-rca.md` | Defects / quirks found and root causes |
| `.cursor/rules/` | Persistent project rules for Cursor |
