import { test, expect } from '../fixtures/pages-fixture';
import { loginAs } from '../src/pom/utils/auth';
import { SortOption } from '../src/pom/common-enums';

test.describe('Products page', () => {
  test.beforeEach(async ({ pages }) => {
    await loginAs(pages, 'standard_user');
  });

  test('TC_PRODUCT_001 - Standard user: product list visible, names/prices valid and price sorting works', async ({ pages }) => {
    const names = await pages.cart.getAllProductNames();
    const prices = await pages.cart.getAllProductPrices();

    expect(names.length, 'Product names list should not be empty').toBeGreaterThan(0);
    expect(names.length, 'Product names and prices lists should have the same length').toEqual(prices.length);
    names.forEach(name => expect(name).toBeTruthy());
    prices.forEach(price => expect(price).toBeGreaterThan(0));

    await pages.products.selectSorting(SortOption.PRICE_LOW_TO_HIGH);
    const lowToHigh = await pages.cart.getAllProductPrices();
    expect(lowToHigh, 'Prices should be sorted low to high').toEqual([...lowToHigh].sort((a, b) => a - b));

    await pages.products.selectSorting(SortOption.PRICE_HIGH_TO_LOW);
    const highToLow = await pages.cart.getAllProductPrices();
    expect(highToLow, 'Prices should be sorted high to low').toEqual([...highToLow].sort((a, b) => b - a));
  });
});