import Pages from '../index';
import users from '../../../data/users.json';

type User = {
  username: string;
  password?: string;
};

const DEFAULT_PASSWORD = process.env.TEST_DEFAULT_PASSWORD ?? 'secret_sauce';

export async function loginAs(
  pages: Pages,
  username: string
): Promise<void> {
  const user = (users as User[]).find(u => u.username === username);

  if (!user) {
    throw new Error(`User "${username}" not found in data/users.json`);
  }

  const userPassword = user.password ?? DEFAULT_PASSWORD;

  await pages.login.navigate();
  await pages.login.validatePage();
  await pages.login.login(user.username, userPassword);
  await pages.products.validatePage();
}
