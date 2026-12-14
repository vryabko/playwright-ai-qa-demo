# playwright-ai-qa-demo

A small, real Playwright + TypeScript project I keep public to show how I build and maintain test automation: UI and API tests that run in CI, one flaky test found and fixed with the cause written down, and evals for an AI feature that can block a release.

Targets are public practice apps: [Sauce Demo](https://www.saucedemo.com) for the UI and [Restful Booker](https://restful-booker.herokuapp.com) for the API.

> Status: work in progress (December 2026).

## What's inside
| Folder | What it shows |
| --- | --- |
| `tests/ui` | Page objects, login once with storageState, 3 browsers + a mobile viewport |
| `tests/api` | Request context, each test owns its data, parallel-safe |
| `evals/` | promptfoo suite for a small Claude-based support-reply function: 20 cases, code checks + an LLM judge; CI fails the build below a 90% pass rate and signs in to Claude with workload identity federation (GitHub OIDC), so no API key is stored |
| `docs/flaky-story.md` | A flaky test I introduced on purpose, how I found the cause, and the fix |
| `.github/workflows` | Runs on pushes to main, every PR and nightly; 2 shards merged into one HTML report with traces, published to GitHub Pages |

## Run it
```bash
npm ci
npx playwright install --with-deps
npm test               # UI + API
npm run evals          # needs ANTHROPIC_API_KEY or ANTHROPIC_AUTH_TOKEN
npx playwright show-report
```

Latest report (last run on main, including nightly): https://vryabko.github.io/playwright-ai-qa-demo/

## Why these choices
_Fill in after building: why Playwright over Selenium here, why storageState, why promptfoo, what the judge model is and how you checked it._

## What I'd do differently
_Fill in honestly after building._

---
Vitalii Riabko · QA automation · Dubai · [Upwork](https://www.upwork.com/freelancers/~0128edb9343c32e528)
