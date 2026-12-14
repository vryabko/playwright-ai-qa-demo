import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { LoginPage } from './pages/LoginPage';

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

// The flaky-test story (docs/flaky-story.md). For this user, Sauce Demo freezes the browser for
// 5 seconds while it draws the products page.
test.describe('performance_glitch_user', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('adds an item to the cart', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    await login.open();
    await login.signIn('performance_glitch_user', 'secret_sauce');
    // Wait for the page itself, not for a guessed time. The default 5 s timeout is shorter than
    // the freeze plus drawing time (about 5.07 s in Chromium), so this check gets 10 s.
    await expect(inventory.title).toBeVisible({ timeout: 10_000 });
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
  });
});
