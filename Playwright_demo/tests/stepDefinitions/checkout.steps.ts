import { createBdd } from "playwright-bdd";
import { test, expect } from "../fixtures/fixture";

const { Given, When, Then } = createBdd(test);

Given(
  "User is logged in with {string}",
  async ({ pageFactory }, Role: string) => {
    await pageFactory.basePage.loginBasedOnRole(Role);
  },
);
When("User adds {string} to the cart", async ({ pageFactory }, product) => {
  await pageFactory.productsPage.addProductToCart(product);
});

When("User navigates to cart", async ({ pageFactory }) => {
  await pageFactory.productsPage.goToCart();
});

Then("User should see {string} in cart", async ({ pageFactory }, product) => {
  const isVisible = await pageFactory.cartPage.isProductInCart(product);
  await expect(isVisible).toBeTruthy();
});

When("User proceeds to checkout", async ({ pageFactory }) => {
  await pageFactory.cartPage.clickCheckout();
});

When(
  "User enters checkout details {string} {string} {string}",
  async ({ pageFactory }, fn, ln, zip) => {
    await pageFactory.checkoutPage.fillDetails(fn, ln, zip);
  },
);

When("User continues checkout", async ({ pageFactory }) => {
  await pageFactory.checkoutPage.clickContinue();
});

Then("User should see checkout overview", async ({ pageFactory }) => {
  const isOverview = await pageFactory.checkoutPage.isOverviewPage();
  await expect(isOverview).toBeTruthy();
});

When("User finishes the order", async ({ pageFactory }) => {
  await pageFactory.checkoutPage.finishOrder();
});

Then(
  "User should see success message {string}",
  async ({ pageFactory }, msg) => {
    const actual = await pageFactory.checkoutPage.getSuccessMessage();
    await expect(actual).toContain(msg);
  },
);
