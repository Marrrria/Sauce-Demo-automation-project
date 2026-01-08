import { test, expect } from '../fixtures/pages-fixture';
import { loginAs } from '../src/pom/utils/auth';
import { readCheckoutData } from '../src/pom/utils/csv-reader';

test.describe('Checkout flow', () => {
    test.beforeEach(async ({ pages }) => {
        await loginAs(pages, 'standard_user');
    });

    test('TC_CHECKOUT_002 - Complete checkout with CSV data and verify totals and confirmation', async ({ pages }) => {
        const checkoutData = readCheckoutData()[0];

        await pages.cart.addFirstNProducts(3);

        // Verify badge count
        expect(await pages.products.getCartBadgeCount(), 'Cart badge should be 3').toBe(3);

        // Open cart and verify items
        await pages.products.clickCart();
        await pages.cart.validatePage();
        const prices = await pages.cart.getAllProductPrices();
        const sum = prices.reduce((acc, p) => acc + p, 0);
        const sumRounded = Math.round(sum * 100) / 100;

        // Checkout
        await pages.cart.clickCheckout();
        await pages.checkout.fillCheckoutInfo(checkoutData);

        // Validate summary amounts
        const { subtotal, tax, total } = await pages.checkout.getSummaryAmounts();
        expect(Math.abs(subtotal - sumRounded), 'Subtotal should match sum of prices').toBeLessThan(0.01);
        expect(Math.abs(total - (subtotal + tax)), 'Total should match subtotal + tax').toBeLessThan(0.01);

        // Finish and verify confirmation
        await pages.checkout.finishOrder();
        expect(await pages.checkout.isOrderComplete(), 'Order should be complete').toBeTruthy();
    });

    test('TC_CHECKOUT_001 -Negative test: Prevent checkout when cart is empty', async ({ pages }) => {
        await pages.products.clickCart();
        const items = await pages.cart.getItemsCount();
        expect(items, 'Cart should be empty').toBe(0);

        // Prefer a strict check: checkout button should be disabled
        const checkoutEnabled = await pages.cart.isCheckoutEnabled();
        expect(checkoutEnabled, 'Checkout button should be disabled when cart is empty').toBeFalsy();
    }
    )
});