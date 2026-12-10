---
name: flaky-triage
description: Triage a flaky Playwright test - reproduce with --repeat-each, open the trace, classify the cause, propose the smallest fix.
---
# Flaky test triage
1. Reproduce: `npx playwright test <file> --repeat-each=20 --project=chromium`. Record pass/fail counts.
2. Open a failing trace (`npx playwright show-trace`). Note the step that failed and what the page looked like.
3. Classify the cause: fixed wait / race with network / shared test data / test order / environment / real app bug.
4. Propose the smallest fix. Prefer web-first assertions and test-owned data over retries.
5. Re-run step 1 and report before/after counts. Never claim stability without the counts.
