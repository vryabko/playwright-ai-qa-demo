# A flaky test, on purpose

_Fill in from your own runs. Do not invent numbers._

**The test:** `tests/ui/cart.spec.ts`, logged in as `performance_glitch_user` (Sauce Demo delays this user on purpose).

**Commit 1 (the flaky version):** waits a fixed time with `page.waitForTimeout(...)` before checking the cart badge.

**What happened:** `npm run flaky:check` (20 repeats) → __ of 20 failed locally; __ of __ failed in CI.

**How I found the cause:** trace viewer showed ...

**Commit 2 (the fix):** replaced the fixed wait with a web-first assertion (`await expect(badge).toHaveText('1')`), which retries until the element is ready or the timeout ends.

**After:** __ of 20 failed.

**What I'd tell a client:** fixed waits are the most common cause I see; they pass on a fast laptop and fail on a busy CI runner.
