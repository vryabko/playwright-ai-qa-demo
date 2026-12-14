# playwright-ai-qa-demo

A small, real Playwright + TypeScript project I keep public to show how I build and maintain test automation: UI and API tests that run in CI, one flaky test found and fixed with the cause written down, and evals for an AI feature that can block a release.

Targets are public practice apps: [Sauce Demo](https://www.saucedemo.com) for the UI and [Restful Booker](https://restful-booker.herokuapp.com) for the API.

> Status: complete as a demo (December 2026). CI runs on every push to main.

## What's inside
| Folder | What it shows |
| --- | --- |
| `tests/ui` | Page objects, login once with storageState, 3 browsers + a mobile viewport |
| `tests/api` | Token and booking fixtures, create/read/update/delete, a schema check, refused requests without a token. Each test creates its own booking and deletes it afterwards, so tests run in parallel |
| `evals/` | promptfoo suite for a small Claude-based support-reply function: 20 cases, code checks + an LLM judge; CI fails the build below a 90% pass rate and signs in to Claude with workload identity federation (GitHub OIDC), so no API key is stored |
| `docs/flaky-story.md` | A test I made flaky on purpose: it failed in Chromium, passed in Firefox, and CI retries hid it. How I found the cause, the fix, and run counts before and after |
| `.github/workflows` | Runs on pushes to main, every PR and on demand; 2 shards merged into one HTML report with traces, published to GitHub Pages |

## Run it
```bash
npm ci
npx playwright install --with-deps
npm test               # UI + API
npm run evals          # needs ANTHROPIC_API_KEY or ANTHROPIC_AUTH_TOKEN
npm run flaky:check    # cart tests 20 times on Chromium (see docs/flaky-story.md)
npx playwright show-report
```

Latest report (last run on main): https://vryabko.github.io/playwright-ai-qa-demo/

## Why these choices
- **Playwright, not Selenium.** Auto-waiting and web-first assertions remove most timing code. One runner covers Chromium, Firefox, WebKit, a mobile viewport and the API, and traces, videos and the HTML report are built in.
- **Log in once with storageState.** A `setup` project logs in and saves the session, and every UI test starts from it. Login has its own tests in `login.spec.ts`, so the other tests don't spend time on it or fail because of it.
- **Fixtures for test data.** Each API test gets a fresh booking from a fixture that deletes it afterwards, pass or fail. That keeps tests independent on a shared public server: 24 parallel runs left no bookings behind.
- **A schema check without a library.** `toEqual` with `expect.any(...)` catches missing, extra and wrongly typed fields. For one resource that is enough, and it adds no dependency.
- **promptfoo for the evals.** The cases are YAML a non-developer can read, code checks and LLM-graded rubrics sit side by side, and a pass-rate threshold becomes an exit code CI can act on.
- **A stronger model as the judge.** Claude Sonnet 5.5 grades the replies of the bot, which runs on Claude Haiku 4.5, so no model grades its own output. The judge's rubric restates the shop's policies on its own instead of reusing the bot's prompt. To check the judge, I read every verdict from the first CI runs. Its failures were real bugs: the bot implied that an order of exactly $50 ships free, and it hinted at exceptions to the return policy. I fixed the bot's prompt for those. It was inconsistent on borderline wording (it passed a reply like "good chance we can still modify it" in one run and failed a similar one in the next), so I made those two criteria explicit.
- **A 90% gate, not 100%.** LLM output varies from run to run: three runs of the same commit scored 20/20, 20/20 and 19/20. The one miss was a borderline reply, and the judge was right to fail it. At 100% the build itself would be flaky, but a real drop in quality still fails it.
- **No stored API key.** CI exchanges GitHub's OIDC token for a short-lived Claude token (workload identity federation), so there is no key to leak or rotate. Evals run only on main, at about $0.10 a run, and there is no nightly schedule, so idle weeks cost nothing.

## What I'd do differently
- **Run each eval case several times.** One run can't tell "the bot got worse" from "the bot had an unlucky run", as with the 19/20 above. Three runs per case, gated on the average, would separate the two, at three times the cost.
- **Build eval cases from real conversations.** 20 hand-written cases cover each policy once or twice. On a real product I would sample real customer questions and track the score across releases.
- **Fail the build on flaky tests, on an app I control.** CI retries hid the flaky test here, and the build stayed green. On a client's own app I would turn on Playwright's `failOnFlakyTests`. Here I left it off, because public demo sites have network blips I can't fix.
- **Upgrade the Anthropic SDK.** The project uses 0.30, which has no workload identity support, so the workflow does the token exchange in a shell step. A newer SDK could do it in code.

---
Vitalii Riabko · QA automation · Dubai · [Upwork](https://www.upwork.com/freelancers/~0128edb9343c32e528)
