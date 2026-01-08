import test, { Locator, Page } from '@playwright/test';
import BasePage from './base-page';
import { CheckoutData } from './utils/csv-reader';


export default class CheckoutPage extends BasePage{

  private inputFirstName: Locator;

  private inputLastName: Locator;

  private inputPostalCode: Locator;

  private cancelButton: Locator;

  private continueButton: Locator;

  private finishButton: Locator;

  private paymentInfo: Locator;

  private shippingInfo: Locator;

  private totalPriceInfo: Locator;

  private subtotalInfo: Locator;

  private taxInfo: Locator;

  private totalPrice: Locator;

  private completeHeader: Locator;

  private backToHomeButton: Locator;


  constructor(page: Page) {
    super(page);
    this.inputFirstName = page.locator('#checkout_info_container #first-name');
    this.inputLastName = page.locator('#checkout_info_container #last-name');
    this.inputPostalCode = page.locator('#checkout_info_container #postal-code');
    this.cancelButton = page.locator('button#cancel');
    this.continueButton = page.locator('input#continue');
    this.finishButton = page.locator('button#finish');
    this.paymentInfo = page.locator('[data-test=payment-info-label]');
    this.shippingInfo = page.locator('[data-test=shipping-info-label]');
    this.totalPriceInfo = page.locator('[data-test=total-info-label]');
    this.subtotalInfo = page.locator('[data-test=subtotal-label]');
    this.taxInfo = page.locator('[data-test=tax-label]');
    this.totalPrice = page.locator('[data-test=total-label]');
    this.completeHeader = page.locator('#checkout_complete_container [data-test=complete-header]')
    this.backToHomeButton = page.locator('button#back-to-products');
  }


   async validatePage(): Promise<void> {
    await this.inputFirstName.waitFor();
    await this.inputLastName.waitFor();
    await this.inputPostalCode.waitFor();
    await this.cancelButton.waitFor();
  }

 async fillCheckoutInfo(data: CheckoutData): Promise<void> {
  await test.step('Fill checkout info', async () => {
    await this.inputFirstName.fill(data.firstName);
    await this.inputLastName.fill(data.lastName);
    await this.inputPostalCode.fill(data.postalCode);
    await this.continueButton.click();
  });
}

async getSummaryAmounts(): Promise<{ subtotal: number; tax: number; total: number }> {
  return test.step('Read order summary amounts', async () => {
    await this.subtotalInfo.waitFor();
    await this.taxInfo.waitFor();
    await this.totalPrice.waitFor();

    const subtotal = parseFloat((await this.subtotalInfo.innerText()).replace(/[^0-9.]/g, '')) || 0;
    const tax = parseFloat((await this.taxInfo.innerText()).replace(/[^0-9.]/g, '')) || 0;
    const total = parseFloat((await this.totalPrice.innerText()).replace(/[^0-9.]/g, '')) || 0;

    return { subtotal, tax, total };
  });
}

async finishOrder(): Promise<void> {
  return test.step('Finish order', async () => {
    await this.finishButton.click();
    await this.completeHeader.waitFor();
  });
}

async isOrderComplete(): Promise<boolean> {
  return test.step('Check order complete', async () => {
    return this.completeHeader.isVisible();
  });
}

async isCheckoutInfoVisible(): Promise<boolean> {
  return test.step('Is checkout info visible', async () => {
    return await this.inputFirstName.isVisible();
  });
}

}
