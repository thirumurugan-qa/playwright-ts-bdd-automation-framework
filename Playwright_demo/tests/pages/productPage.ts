import { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator(".title");
  }

  async isOnProductsPage(): Promise<boolean> {
    return (await this.title.textContent()) === "Products";
  }
}