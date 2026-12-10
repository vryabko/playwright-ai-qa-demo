import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';

// These tests need a fresh, logged-out browser.
test.use({ storageState: { cookies: [], origins: [] } });

test('standard user logs in and lands on the products page', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(new InventoryPage(page).title).toHaveText('Products');
});

test('locked out user sees a clear error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn('locked_out_user', 'secret_sauce');
  await expect(login.error).toContainText('locked out');
});

// TODO: wrong password, empty fields.
