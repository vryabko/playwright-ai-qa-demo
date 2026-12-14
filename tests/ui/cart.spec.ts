import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';

test('add one item to the cart', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await expect(inventory.cartBadge).toHaveText('1');
});

test('remove an item from the cart', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await inventory.openCart();
  await cart.remove('Sauce Labs Backpack');
  await expect(cart.itemNames).toHaveCount(0);
  await expect(inventory.cartBadge).toBeHidden();
});

// Day 3: the flaky-test story lives here (see docs/flaky-story.md).
