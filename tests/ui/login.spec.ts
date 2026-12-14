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

// One test per bad input; the error text is what Sauce Demo shows today.
const badLogins = [
  { name: 'wrong password', user: 'standard_user', pass: 'wrong_password', error: 'Username and password do not match' },
  { name: 'empty username', user: '', pass: '', error: 'Username is required' },
  { name: 'empty password', user: 'standard_user', pass: '', error: 'Password is required' },
];

for (const { name, user, pass, error } of badLogins) {
  test(`${name} shows an error and stays on the login page`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn(user, pass);
    await expect(login.error).toContainText(error);
    await expect(login.submit).toBeVisible();
  });
}
