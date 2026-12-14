# A flaky test, on purpose

**The test:** `tests/ui/cart.spec.ts` › `performance_glitch_user` › `adds an item to the cart`. Sauce Demo slows this user down on purpose.

## Commit 1: the flaky version ([36d1e39](https://github.com/vryabko/playwright-ai-qa-demo/commit/36d1e39))

Log in, sleep 5 seconds because "this user is slow", then check the page once:

```ts
await login.signIn('performance_glitch_user', 'secret_sauce');
await page.waitForTimeout(5000); // this user's login is slow, give it 5 seconds
expect(await inventory.title.isVisible()).toBe(true);
await inventory.addToCart('Sauce Labs Backpack');
expect(await inventory.cartBadge.isVisible()).toBe(true);
```

## What happened

20 repeats per row on my laptop (14 December 2026), plus one CI run:

| Run | Failed |
| --- | --- |
| `npm run flaky:check` (Chromium, 7 workers) | 20 of 20 |
| Chromium, 10 workers (a busier machine) | 17 of 20, then 19 of 20 |
| Firefox | 0 of 20 |
| WebKit | 0 of 20 |
| Chromium with `--trace on` | 0 of 20 |
| Chromium with 1 retry and the trace recorded on the retry, as in CI (10 repeats) | 10 of 10 failed the first try and passed the retry |
| [CI](https://github.com/vryabko/playwright-ai-qa-demo/actions/runs/49270075986) | Chromium and mobile failed the first try and passed the retry; Firefox and WebKit passed. The build was **green**, with the test only labelled "flaky" |

The same test always passed in two browsers, almost always failed in Chromium, sometimes passed under load, and always passed while being traced. In CI, the retries hid it.

## How I found the cause

1. **The trace changed the result.** With `--trace on` the test passed 20 of 20. In CI the trace is recorded only on the retry, so the trace you open is from the attempt that passed. Recording a trace means taking a snapshot of the page after each action, and that has to wait for the page, which shifts the timing.
2. **The failure screenshot was misleading.** It shows the products page fully drawn, because it is taken when the test ends, about 70 ms after the check ran.
3. **Timing the steps without a trace showed the difference.** In Chromium the login click returns at once, and the products page appears 5.07 s later. In Firefox and WebKit the click itself takes about 5 s, so the sleep starts after the page is ready.
4. **Sauce Demo's own JavaScript explains it.** For this user, the products page runs a loop for 5,000 ms while it draws, which freezes the browser tab. A 5-second sleep that starts right after the click ends about 70 ms before the page appears. Under heavy load Chromium's click sometimes waits for the freeze too, which is why it occasionally passed.

**Cause:** a fixed wait. How much margin it had depended on the browser, on machine load, and on whether a trace was being recorded.

## Commit 2: the fix ([2a71e5d](https://github.com/vryabko/playwright-ai-qa-demo/commit/2a71e5d))

No sleep. Wait for the page itself with web-first assertions, which retry until the condition is true or the timeout ends:

```ts
await login.signIn('performance_glitch_user', 'secret_sauce');
await expect(inventory.title).toBeVisible({ timeout: 10_000 });
await inventory.addToCart('Sauce Labs Backpack');
await expect(inventory.cartBadge).toHaveText('1');
```

The timeout matters. The default of 5 s is shorter than the 5.07 s this page needs, and with it the check failed as well. 10 s comes from the measured delay plus room to spare.

## After

| Run | Failed |
| --- | --- |
| `npm run flaky:check` (Chromium) | 0 of 20 |
| Chromium, 10 workers | 0 of 20 |
| Firefox | 0 of 20 |
| WebKit | 0 of 20 |
| [CI](https://github.com/vryabko/playwright-ai-qa-demo/actions/runs/49270596511) | Passed on the first try in all four browser projects |

It also got faster: 20 Firefox repeats took 26 s instead of 41 s, because the sleep is gone.

## What I'd tell a client

A fixed wait records one machine's timing on one day; a web-first assertion waits for the thing the test needs. Retries kept this build green, so the only sign was the "flaky" label in the report, which is worth reading on every run. And if a trace makes a failure disappear, measure without it.
