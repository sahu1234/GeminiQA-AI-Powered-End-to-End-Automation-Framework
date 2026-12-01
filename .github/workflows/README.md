# GeminiQA – AI-Powered End-to-End Automation Framework

<p>
  <a href="https://github.com/sahu1234/GeminiQA-AI-Powered-End-to-End-Automation-Framework/actions/workflows/playwright.yml">
    <img src="https://github.com/sahu1234/GeminiQA-AI-Powered-End-to-End-Automation-Framework/actions/workflows/playwright.yml/badge.svg" alt="Playwright Tests" />
  </a>
  <a href="https://playwright.dev/">
    <img src="https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white" alt="Playwright TypeScript" />
  </a>
  <a href="https://aistudio.google.com/">
    <img src="https://img.shields.io/badge/Gemini_AI-%40google%2Fgenai-4285F4?logo=google&logoColor=white" alt="Gemini AI" />
  </a>
</p>

**GeminiQA** is an automated website testing project built to verify an entire online shopping experience—from opening the homepage to checking out and downloading an invoice—without manual clicking. It tests [Automation Exercise](https://automationexercise.com/) across **Chrome, Firefox, and Safari** and pairs reliable browser automation with **Google Gemini AI** to help design new tests and explain failures in plain language.

## What This Project Does (In Plain English)

Think of GeminiQA as an **automated mystery shopper** combined with an **AI assistant**:

- **Automated Mystery Shopper (Playwright):** Launches real browsers, searches for products, hovers over items to add them to a cart, checks that prices and totals add up, registers a brand-new fake customer, completes a simulated checkout, downloads the receipt, and cleans up the test account afterward.
- **Built-In Safety & Diagnostics:** Whenever something breaks, it automatically saves a **screenshot**, a **video**, a **step-by-step replay trace**, and any **browser error logs** so anyone on the team can see exactly what went wrong.
- **AI Testing Assistant (Google Gemini):**
  - **Test Idea Generator:** Turns a plain-English feature description into structured test cases (happy path, error cases, and edge cases) plus a draft test script for human review.
  - **Failure Explainer:** Reads failed test reports and explains the likely cause and recommended fix.

## Why It Matters

| Challenge in Manual Testing | How GeminiQA Solves It |
| :--- | :--- |
| Clicking through checkout by hand takes hours before every release | Runs 39 automated checks across Chrome, Firefox, and Safari in minutes |
| Reusing the same test email causes "account already exists" failures | Generates a fresh, realistic fake shopper for every single test run |
| Hard to tell why a test failed in the cloud | Captures screenshots, video, console errors, and trace replays automatically |
| Writing new test scenarios from scratch is slow | Uses Gemini AI to draft scenarios while keeping humans in control of final code |

## What User Journeys Are Tested

| Area | What the Automated Shopper Checks | Test File |
| :--- | :--- | :--- |
| **Homepage & Menu** | Confirms the store loads and all 8 top navigation links are visible | `tests/smoke/homepage.spec.ts` |
| **Login & Signup** | Verifies login/signup forms appear and wrong passwords show the proper error | `tests/authentication/login.spec.ts` |
| **Product Catalog & Search** | Confirms products load and keyword searches only show matching items | `tests/products/products.spec.ts` |
| **Shopping Cart & Math** | Hover-adds items, checks `unit price × quantity = total`, updates quantity to `4`, removes items, and checks empty-cart state | `tests/cart/cart.spec.ts` |
| **Full Checkout & Cleanup** | Registers a new user, checks delivery/billing addresses, submits a dummy test card, downloads and verifies the `.txt` invoice, tests logout/re-login, and deletes the test account | `tests/checkout/e2e-checkout.spec.ts` |

> **Safety Note:** All checkout tests use a sandboxed practice payment form with synthetic test numbers. No real money or personal data is ever used.

## How the Project Is Organized

```text
├── .github/workflows/playwright.yml   # Cloud automation that runs tests on every code push
├── ai/                                # Google Gemini AI helper scripts
│   ├── geminiClient.ts                # Connects safely to Gemini API with retry handling
│   ├── testCaseGenerator.ts           # Drafts new test cases into ai/generated/
│   └── failureAnalyzer.ts             # Explains why failed tests broke
├── config/env.ts                      # Loads environment settings safely
├── src/
│   ├── base/BasePage.ts               # Common browser actions (click, type, wait, screenshot)
│   ├── pages/                         # One file per website page (Home, Login, Cart, Checkout, etc.)
│   ├── fixtures/testFixtures.ts       # Wires pages, fake data, and error tracking into tests
│   ├── data/testDataFactory.ts        # Creates unique fake shoppers and dummy card details
│   ├── constants/appConstants.ts      # Central URLs and expected screen messages
│   ├── types/test.types.ts            # TypeScript data definitions
│   └── utils/                         # Logging and file helpers
├── tests/                             # All automated test suites grouped by feature
├── .env.example                       # Safe template showing required settings (no real keys)
├── playwright.config.ts               # Browser matrix, reporting, screenshots, and trace settings
└── tsconfig.json                      # Strict TypeScript compiler rules
