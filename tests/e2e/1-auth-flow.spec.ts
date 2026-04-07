import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('P0 Smoke Suite: Auth Flow', () => {
  test('User can successfully login and access dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    // 1. Navigate to login
    await loginPage.goto();

    // 2. Perform login action
    await loginPage.login('smoke-test-user@belloga.com', 'password123');

    // 3. Verify successful redirection via auto-wait
    await loginPage.expectLoginSuccess();

    // 4. Verify LocalStorage JWT existence
    const token = await page.evaluate(() => localStorage.getItem('access_token'));
    expect(token).toBeTruthy();
  });
});
