import { test, expect } from '@playwright/test';
import { CVEditorPage } from '../pages/CVEditorPage';

test.describe('Destructive Suite: Unhappy Paths', () => {
  
  test('Rate Limiter catches 10 rapid save requests (Rage Clicking)', async ({ page }) => {
    // Inject mock auth token to bypass login for this test
    await page.addInitScript(() => {
      localStorage.setItem('access_token', 'mock_token_123');
    });

    const cvPage = new CVEditorPage(page);
    await cvPage.goto();

    // Action: Spam click the save button 10 times quickly
    await cvPage.rageClickSave(10);

    // Assertion: FastApi slowapi should return 429 and UI should show toast
    await cvPage.waitForRateLimitError();
  });

  test('Session Expiry: Token invalidation mid-flow redirects to login', async ({ page }) => {
    // Setup authenticated state
    await page.addInitScript(() => {
      localStorage.setItem('access_token', 'mock_token_123');
    });

    const cvPage = new CVEditorPage(page);
    await cvPage.goto();

    // MALICIOUS ACTION: Delete token while user is editing
    await page.evaluate(() => localStorage.removeItem('access_token'));

    // Trigger an API call by trying to save
    await cvPage.saveCVBtn.click();

    // ASSERTION: System should detect 401 and kick user to login page
    await expect(page).toHaveURL('/login');
  });

});
