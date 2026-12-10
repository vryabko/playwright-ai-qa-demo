import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

// Sauce Demo publishes these practice logins on its own login page.
setup('log in as standard_user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn('standard_user', 'secret_sauce');
  await expect(page.getByTestId('inventory-container')).toBeVisible();
  await page.context().storageState({ path: '.auth/standard_user.json' });
});
