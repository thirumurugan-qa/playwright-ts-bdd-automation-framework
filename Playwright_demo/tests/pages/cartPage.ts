import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutBtn = page.locator("#checkout");
  }

  async isProductInCart(productName: string): Promise<boolean> {
    return await this.page.locator(".inventory_item_name", {
      hasText: productName,
    }).isVisible();
  }

  async clickCheckout() {
    await this.checkoutBtn.click();
  }
}