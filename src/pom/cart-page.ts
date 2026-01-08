import test, { Locator, Page } from '@playwright/test';
import BasePage from './base-page';
import ProductsPage from './products-page';


export default class CartPage extends ProductsPage {

  private itemNameLinks: Locator;

  private addToCartButton: Locator;

  private removeFromCartButton: Locator;

  private itemQuantity: Locator;

  private continueShoppingButton: Locator;

  private checkoutButton: Locator;

  private listItems: Locator;

  private itemNames: Locator;

  private itemPrices: Locator;



  constructor(page: Page) {
    super(page);
    this.itemNameLinks = page.locator('[data-test*=title-link]');
    this.addToCartButton = page.locator('#inventory_container button[data-test^=add-to-cart]');
    this.removeFromCartButton = page.locator('button[data-test^=remove]');
    this.itemQuantity = page.locator('[data-test=item-quantity]');
    this.continueShoppingButton = page.locator('button#continue-shopping');
    this.checkoutButton = page.locator('button#checkout');
    this.listItems = page.locator('[data-test=inventory-item]');
    this.itemNames = page.locator('[data-test=inventory-item-name]');
    this.itemPrices = page.locator('[data-test=inventory-item-price]');
  }


  async validatePage(): Promise<void> {
    await this.itemNames.first().waitFor();
    await this.itemNameLinks.first().waitFor();
    await this.itemPrices.first().waitFor();
  }


  async addFirstNProducts(count: number): Promise<void> {
    await test.step(`Add ${count} products to cart`, async () => {
      const available = await this.addToCartButton.count();
      const toClick = Math.min(count, available);
      for (let i = 0; i < toClick; i++) {
        await this.addToCartButton.nth(i).click();
      }
    });
  }

  async removeFirstProduct(): Promise<void> {
    await test.step('Remove first product from cart', async () => {
      await this.removeFromCartButton.first().click();
    });
  }

  async getAllProductNames(): Promise<string[]> {
    return test.step('Get all product names', async () => {
      await this.listItems.first().waitFor();
      const count = await this.listItems.count();
      const names: string[] = [];
      for (let i = 0; i < count; i++) {
        const name = (await this.itemNames.nth(i).innerText()).trim();
        names.push(name);
      }
      return names;
    });
  }

  async getAllProductPrices(): Promise<number[]> {
    return test.step('Get all product prices', async () => {
      await this.listItems.first().waitFor();
      const count = await this.listItems.count();
      const prices: number[] = [];
      for (let i = 0; i < count; i++) {
        const priceText = (await this.itemPrices.nth(i).innerText()).trim();
        const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
        prices.push(price);
      }
      return prices;
    });
  }

  async clickCheckout(): Promise<void> {
  return test.step('Go to checkout', async () => {
    await this.checkoutButton.click();
  });
}

async getItemsCount(): Promise<number> {
  return test.step('Get cart items count', async () => {
    return await this.listItems.count();
  });
}

async isCheckoutEnabled(): Promise<boolean> {
  return test.step('Is checkout enabled', async () => {
    return await this.checkoutButton.isEnabled();
  });
}

}
