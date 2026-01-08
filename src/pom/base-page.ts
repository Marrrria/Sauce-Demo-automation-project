import test, {Page} from '@playwright/test';

export default abstract class BasePage {
  protected page: Page;

  protected path: string;

  protected constructor(page: Page) {
    this.page = page;
    this.path = '';
  }

   abstract validatePage(): Promise<void>;

  async navigate(path?: string): Promise<void> {
    await test.step(`Navigate to ${path || this.path}`, async () => {
      await this.page.goto(path || this.path, { timeout: 15000, waitUntil: 'domcontentloaded' });
    });
  }

  async bringToFront(): Promise<void> {
    await test.step('Bring page to front', async () => {
      await this.page.bringToFront();
    });
  }

  async getUrl(): Promise<string> {
    return test.step(`Get page url`, async () => {
      return this.page.url();
    });
  }
}
