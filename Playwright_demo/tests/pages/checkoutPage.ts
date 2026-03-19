import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly successMsg: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator("#first-name");
    this.lastName = page.locator("#last-name");
    this.postalCode = page.locator("#postal-code");
    this.continueBtn = page.locator("#continue");
    this.finishBtn = page.locator("#finish");
    this.successMsg = page.locator(".complete-header");
  }

  async fillDetails(fn: string, ln: string, zip: string) {
    await this.firstName.fill(fn);
    await this.lastName.fill(ln);
    await this.postalCode.fill(zip);
  }

  async clickContinue() {
    await this.continueBtn.click();
  }

  async isOverviewPage(): Promise<boolean> {
    return await this.page.locator(".title", { hasText: "Checkout: Overview" }).isVisible();
  }

  async finishOrder() {
    await this.finishBtn.click();
  }

  async getSuccessMessage(): Promise<string | null> {
    return await this.successMsg.textContent();
  }
}