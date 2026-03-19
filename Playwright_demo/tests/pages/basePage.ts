import { Page, Locator, expect, BrowserContext } from "@playwright/test";
import { getCredentials } from "../helper/auth";

export class basePage {
  private readonly page: Page;
  private readonly context: BrowserContext;

  public readonly usernameField: Locator;
  public readonly passwordField: Locator;
  public readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.context = page.context();
    this.usernameField = page.locator("#user-name");
    this.passwordField = page.locator("#password");
    this.loginButton = page.locator("#login-button");
  }

  async loginBasedOnRole(Role: string) {
    const baseUrl = process.env.BASE_URL?.trim();
    expect(baseUrl, "[config] BASE_URL must be set in env").toBeTruthy();

    const { username, password } = getCredentials(Role);
    if(!username|| !password){
        throw new Error(
            `[login] missing credentials for role "${Role}". Ensure .env.<env> is set.`,
        );
    }
    await this.page.goto(baseUrl!,{
        waitUntil:"domcontentloaded",
        timeout:10_000,
    });
    await this.usernameField.waitFor({state:"visible",timeout:8_000});
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}
