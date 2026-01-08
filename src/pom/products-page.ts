import test, { Locator, Page } from '@playwright/test';
import BasePage from './base-page';
import { SortOption } from './common-enums';


export default class ProductsPage extends BasePage{

  private productTitle: Locator;

  private sortDropdown: Locator;

  private shopingCartLink: Locator;

  private shopingCartBadge: Locator;

  private menuButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('#header_container [data-test=title]');
    this.sortDropdown = page.locator('[data-test=product-sort-container]');
    this.shopingCartLink = page.locator('#shopping_cart_container a[data-test=shopping-cart-link]');
    this.shopingCartBadge = page.locator('#shopping_cart_container [data-test=shopping-cart-badge]');
    this.menuButton = page.locator('button#react-burger-menu-btn');
  }

   async validatePage(): Promise<void> {
    await this.productTitle.waitFor();
    await this.sortDropdown.waitFor();
    await this.shopingCartLink.waitFor();
    await this.menuButton.waitFor();
  }

  async isProductTitleVisible(): Promise<boolean> {
    return test.step('Check if product title visible', async () => {
      const visible = await this.productTitle.isVisible();
      return visible;
    });
  }

async selectSorting(option: SortOption): Promise<void> {
  await test.step(`Select sorting: ${option}`, async () => {
    await this.sortDropdown.selectOption(option);
  });
}

async getCartBadgeCount(): Promise<number> {
  return test.step('Get cart badge count', async () => {
    if (!(await this.shopingCartBadge.count())) return 0;
    if (!(await this.shopingCartBadge.isVisible())) return 0;
    const text = (await this.shopingCartBadge.innerText()).trim();
    return parseInt(text, 10) || 0;
  });
}

async clickCart(): Promise<void> {
  return test.step('Open cart page', async () => {
    await this.shopingCartLink.click();
  });
}

}
