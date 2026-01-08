import { test, expect } from '../fixtures/pages-fixture';
import { loginAs } from '../src/pom/utils/auth';

test.describe('Cart feature', () => {
  test.beforeEach(async ({ pages }) => {
    await loginAs(pages, 'standard_user');
  });

  test('TC_CART_001 -Add 3 products, verify badge, remove one and verify cart updates', async ({ pages }) => {
    const numItemsToAdd = 3;
    const numItemsAfterRemove = 2;
    // Add first 3 products
    await pages.cart.addFirstNProducts(numItemsToAdd);

    // Verify badge is 3
    const badge = await pages.products.getCartBadgeCount();
    expect(badge, `Cart badge should be ${numItemsToAdd}, but it was ${badge}`).toBe(numItemsToAdd);

    // Open cart and verify there are 3 items
    await pages.products.clickCart();
    await pages.cart.validatePage();
    const namesBefore = await pages.cart.getAllProductNames();
    expect(namesBefore.length, `Should have ${numItemsToAdd} items in cart, but it was ${namesBefore.length}`).toBe(numItemsToAdd);

    // Remove first item and verify cart updates
    await pages.cart.removeFirstProduct();
    const namesAfter = await pages.cart.getAllProductNames();
    expect(namesAfter.length, `Should have ${numItemsAfterRemove} items in cart after removal, but it was ${namesAfter.length}`).toBe(numItemsAfterRemove);

    // Verify badge updated to 2
    const badgeAfter = await pages.products.getCartBadgeCount();
    expect(badgeAfter, `Cart badge should be ${numItemsAfterRemove}, but it was ${badgeAfter}`).toBe(numItemsAfterRemove);
  });
});