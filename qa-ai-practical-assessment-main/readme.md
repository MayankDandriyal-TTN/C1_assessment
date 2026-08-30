# QA GenAI Practical Assessment — Practice Software Testing (Toolshop)

**Application Under Test:** [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/)  
**API:** [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com/api/documentation)  
**Automation Framework:** Playwright (Page Object Model)

## Repository Structure

```
qa-ai-practical-assessment/
├── FunctionalTestCase.csv       # Manual functional test cases
├── API/                         # API page objects & test data
├── UI/                          # UI page objects & utilities
├── tests/                       # UI Test & API Test specs
├── commonUtils/                 # Shared test data (faker)
├── execution-reports/           # HTML report + results.json
├── package.json
├── playwright.config.js
├── project-info.md              # Part A — AI workflow & project summary
├── requirement-risk-analysis.md # AC → risk → test traceability
├── tool-workflow.md             # Cursor tool workflow & model strategy
├── exploratory-notes.md         # Exploratory notes + automation opportunities
├── defect-rca.md                # Defect report / root cause analysis
├── readme.md                    # This file
├── .cursor/rules/               # Cursor project rules
└── ai-prompts/                  # Prompt history & validation notes
```

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
cd qa-ai-practical-assessment
npm install
npx playwright install --with-deps
```

## Run Tests

All commands run from the repository root.

| Command | Description |
|---------|-------------|
| `npm test` | Run full UI + API suite |
| `npm run test:smoke` | Smoke tests only (`@smoke`) |
| `npm run test:regression` | Regression tests only (`@regression`) |
| `npm run test:ui` | UI tests only |
| `npm run test:api` | API tests only |
| `npm run report` | Open last HTML report |

### Run with visible browser

```bash
npx playwright test --headed
npx playwright test "tests/UI Test/03_recordedE2EFlowTest.spec.js" --headed
```

### Debug / UI mode

```bash
npx playwright test --ui
npx playwright test --debug
```

## Test Coverage Summary

### UI (AC1 — Registration & Login)
| ID | Type | Tag |
|----|------|-----|
| TC-UI-01/02 | Register, login, verify profile | @smoke |
| TC-UI-03 | Duplicate email rejected | @regression |
| TC-UI-04 | Wrong password rejected | @regression |

### UI (AC2 — End-to-End Purchase)
| ID | Type | Tag |
|----|------|-----|
| TC-UI-05 | Cart quantity recalculation | @smoke |
| TC-UI-06 | Cash on Delivery + double confirm invoice | @smoke |
| TC-UI-07 | Single confirm does not generate invoice | @regression |
| TC-UI-08 | Incomplete billing address blocked | @regression |
| TC-UI-09 | Full recorded user journey (E2E) | @smoke |

### API (AC1 — Auth & Cart)
| ID | Type | Tag |
|----|------|-----|
| API-AC1-01/02/03 | Register, login, create cart | @smoke |
| API-AC1-04 | Duplicate email rejected | @regression |
| API-AC1-05 | Wrong password rejected | @regression |

### API (AC2 — Products & Invoice)
| ID | Type | Tag |
|----|------|-----|
| API-AC2-01/02/03 | Products, cart, generate invoice | @smoke |
| API-AC2-04 | Missing billing field rejected | @regression |
| API-AC2-05 | Invalid cart_id rejected | @regression |

## Reports & Execution Evidence

After running tests:

- **HTML report:** `execution-reports/html-report/index.html`
- **JSON results:** `execution-reports/results.json`

```bash
npm test
npm run report
# or: npx playwright show-report execution-reports/html-report --port 9333
```

## Test Data

- **UI/API users:** `commonUtils/utils.js` — `generateUniqueUser()` (unique email per run)
- **Recorded flow dataset:** `getRecordedUserDataset()` (India address, fixed credentials pattern)
- **API invoice payload:** `API/testdata/invoicePayload.json`

## Known Application Behaviour

- **Invoice generation:** Checkout requires pressing **Confirm twice** on the payment step.
- **Registration:** Requires `house_number`, country code (e.g. `IN`), and full address fields.

## AI Prompts & Workflow Docs

| Doc | Description |
|-----|-------------|
| `ai-prompts/` | Prompt history, iterations, validation notes |
| `tool-workflow.md` | How Cursor was used (models, context, validation) |
| `project-info.md` | Part A assessment answers |
| `requirement-risk-analysis.md` | Requirements, risks, AC→TC mapping |
| `exploratory-notes.md` | Exploration + automation opportunities |
| `defect-rca.md` | Defects / quirks and RCA |

### Optional headed slow-mo

```bash
SLOW_MO=200 npx playwright test --headed
```
