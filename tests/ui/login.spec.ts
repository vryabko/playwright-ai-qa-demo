import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

// These tests need a fresh, logged-out browser.
test.use({ storageState: { cookies: [], origins: [] } });

test('locked out user sees a clear error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn('locked_out_user', 'secret_sauce');
  await expect(login.error).toContainText('locked out');
});

// TODO (Claude Code): happy-path login, wrong password, empty fields.
