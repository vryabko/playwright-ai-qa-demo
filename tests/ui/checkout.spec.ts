import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test('checkout happy path: one item from cart to order confirmation', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await inventory.openCart();
  await expect(cart.itemNames).toHaveText(['Sauce Labs Backpack']);

  await cart.checkout();
  await checkout.fillInformation('Test', 'Buyer', '00000');
  await expect(checkout.itemNames).toHaveText(['Sauce Labs Backpack']);
  await expect(checkout.itemTotal).toHaveText('Item total: $29.99');

  await checkout.finish();
  await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
});
