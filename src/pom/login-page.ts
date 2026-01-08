import test, { Locator, Page } from '@playwright/test';
import BasePage from './base-page';


export default class LoginPage extends BasePage{

  private userNameInput: Locator;

  private passwordInput: Locator;

  private loginButton: Locator;

  private errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.userNameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test=error]');
  }
  
   async validatePage(): Promise<void> {
    await this.userNameInput.waitFor();
    await this.passwordInput.waitFor();
    await this.loginButton.waitFor();
  }


  async login(username: string, password: string): Promise<void> {
    await test.step(`Login with username "${username}" and password`, async () => {
      await this.userNameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    });
  }

 async getErrorText(): Promise<string> {
  return test.step('Get error text', async () => {
    await this.errorMessage.waitFor({ state: 'visible' });
    return (await this.errorMessage.innerText()).trim();
  });
}

}
