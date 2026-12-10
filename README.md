# playwright-ai-qa-demo

A small, real Playwright + TypeScript project I keep public to show how I build and maintain test automation: UI and API tests that run in CI, one flaky test found and fixed with the cause written down, and evals for an AI feature that can block a release.

Targets are public practice apps: [Sauce Demo](https://www.saucedemo.com) for the UI and [Restful Booker](https://restful-booker.herokuapp.com) for the API.

> Status: work in progress (December 2026).

## What's inside
| Folder | What it shows |
| --- | --- |
| `tests/ui` | Page objects, login once with storageState, 3 browsers + a mobile viewport |
| `tests/api` | Request context, each test owns its data, parallel-safe |
| `evals/` | promptfoo suite for a small Claude-based support-reply function: code checks + LLM-as-judge |
| `docs/flaky-story.md` | A flaky test I introduced on purpose, how I found the cause, and the fix |
| `.github/workflows` | Runs on every push and PR plus nightly; HTML report with traces on GitHub Pages |

## Run it
```bash
npm ci
npx playwright install --with-deps
npm test               # UI + API
npm run evals          # needs ANTHROPIC_API_KEY
npx playwright show-report
```

Latest report: _link to GitHub Pages_

## Why these choices
_Fill in after building: why Playwright over Selenium here, why storageState, why promptfoo, what the judge model is and how you checked it._

## What I'd do differently
_Fill in honestly after building._

---
Vitalii Riabko · QA automation · Dubai · [Upwork](https://www.upwork.com/freelancers/~0128edb9343c32e528)
