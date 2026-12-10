import { test, expect } from '@playwright/test';

test('add one item to the cart', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});

// TODO (Claude Code): checkout happy path, sort by price, remove item.
// Day 3: the flaky-test story lives here (see docs/flaky-story.md).
