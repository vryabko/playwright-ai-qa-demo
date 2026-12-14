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

// The flaky-test story (docs/flaky-story.md). Sauce Demo slows down this user's login on purpose.
test.describe('performance_glitch_user', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('adds an item to the cart', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    await login.open();
    await login.signIn('performance_glitch_user', 'secret_sauce');
    await page.waitForTimeout(5000); // this user's login is slow, give it 5 seconds
    expect(await inventory.title.isVisible()).toBe(true);
    await inventory.addToCart('Sauce Labs Backpack');
    expect(await inventory.cartBadge.isVisible()).toBe(true);
  });
});
