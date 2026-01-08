import { Page } from '@playwright/test';
import LoginPage from './login-page';
import ProductsPage from './products-page';
import CartPage from './cart-page';
import CheckoutPage from './checkout-page';

export default class Pages {
  readonly login: LoginPage;
  readonly products: ProductsPage;
  readonly cart: CartPage;
  readonly checkout: CheckoutPage;

  constructor(page: Page) {
    this.login = new LoginPage(page);
    this.products = new ProductsPage(page);
    this.cart = new CartPage(page);
    this.checkout = new CheckoutPage(page);
  }
}
