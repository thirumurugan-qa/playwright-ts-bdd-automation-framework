import { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator(".title");
    this.cartIcon = page.locator(".shopping_cart_link");
  }

  async isOnProductsPage(): Promise<boolean> {
    const text = await this.title.textContent();
    return text === "Products";
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator(".inventory_item")
      .filter({ hasText: productName });

    await product.locator("button").click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}