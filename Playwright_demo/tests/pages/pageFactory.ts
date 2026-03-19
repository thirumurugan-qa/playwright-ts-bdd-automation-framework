import { Page } from "@playwright/test";
import { basePage } from "./basePage";
import { ProductsPage } from "./productPage";
import { CartPage } from "./cartPage";
import { CheckoutPage } from "./checkoutPage";

export class PageFactory {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get basePage() {
    return new basePage(this.page);
  }

  get productsPage() {
    return new ProductsPage(this.page);
  }

  get cartPage() {
    return new CartPage(this.page);
  }

  get checkoutPage() {
    return new CheckoutPage(this.page);
  }
}