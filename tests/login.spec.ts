import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';

test.describe('Login Tests @smoke', () => {

  test('invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.invalidUser.email, users.invalidUser.password);

    // Wait for page to respond after login attempt
    await page.waitForTimeout(2000);

    // Check for any error message on the page
    const errorMessage = page.locator('p').filter({ hasText: /incorrect|invalid|error/i });
    await expect(errorMessage).toBeVisible({ timeout: 10000 });
  });

  test('login page has correct title', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page).toHaveTitle(/Automation Exercise/);
  });

});