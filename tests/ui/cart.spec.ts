import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';

test('add one item to the cart', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await expect(inventory.cartBadge).toHaveText('1');
});

// TODO: remove item.
// Day 3: the flaky-test story lives here (see docs/flaky-story.md).
