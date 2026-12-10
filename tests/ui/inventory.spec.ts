import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';

test('sort by price, low to high', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.open();

  // Work out the expected order from what is on the page, so the test
  // does not depend on today's catalogue.
  const prices = await inventory.prices();
  const expected = [...prices].sort((a, b) => a - b).map((p) => `$${p.toFixed(2)}`);

  await inventory.sortBy('Price (low to high)');

  // toHaveText with an array checks every item, in order, and retries until the list re-renders.
  await expect(inventory.itemPrices).toHaveText(expected);
});
