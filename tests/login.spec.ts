import { test, expect } from '../fixtures/pages-fixture';
import users from '../data/users.json';

const DEFAULT_PASSWORD = process.env.TEST_DEFAULT_PASSWORD ?? 'secret_sauce';

test.describe('Login to website with valid and invalid credentials', () => {

  users.forEach(user => {
    test(`TC_LOGIN_001 - Login attempt with user: ${user.username}`, async ({ pages }) => {
      await pages.login.navigate();
      await pages.login.validatePage();
      const password = (user as any).password ?? DEFAULT_PASSWORD;
      await pages.login.login(user.username, password);

      if (user.valid) {
        const isVisible = await pages.products.isProductTitleVisible();
        expect(isVisible, `For user "${user.username}", expected product title to be visible`).toBeTruthy();
      }
    });
  });

  test('TC_LOGIN_002 - Negative test: Locked-out user shows proper error message', async ({ pages }) => {
    await pages.login.navigate();
    await pages.login.validatePage();
    const locked = (users as any[]).find(u => u.username === 'locked_out_user');
    await pages.login.login(locked.username, DEFAULT_PASSWORD);

    const errorText = await pages.login.getErrorText();
    expect(errorText, `For user "${locked.username}", expected error to include "${locked.error}"`).toContain(locked.error);
  });

});