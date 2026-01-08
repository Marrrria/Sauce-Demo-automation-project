import { test as base } from '@playwright/test';
import Pages from '../src/pom';

type Fixtures = {
  pages: Pages;
};

export const test = base.extend<Fixtures>({
  pages: async ({ page }, use) => {
    await use(new Pages(page));
  }
});

export { expect } from '@playwright/test';
