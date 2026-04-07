import { expect, type Locator, type Page } from '@playwright/test';

export class CVEditorPage {
  readonly page: Page;
  readonly addExperienceBtn: Locator;
  readonly saveCVBtn: Locator;
  readonly addEducationBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addExperienceBtn = page.getByTestId('btn-add-experience');
    this.saveCVBtn = page.getByTestId('btn-save-cv');
    this.addEducationBtn = page.getByTestId('btn-add-education');
  }

  async goto() {
    await this.page.goto('/cv/edit');
  }

  async rageClickSave(clicks: number) {
    for (let i = 0; i < clicks; i++) {
      await this.saveCVBtn.click({ force: true });
    }
  }

  async waitForRateLimitError() {
    const errorToast = this.page.getByText('Too Many Requests');
    await expect(errorToast).toBeVisible();
  }
}
