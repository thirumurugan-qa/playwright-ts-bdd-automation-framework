import { createBdd } from "playwright-bdd";
import { test, expect } from "../fixtures/fixture";

const { Given, Then } = createBdd(test);

Given('User is logged in with {string}', async ({pageFactory}, role) => {
await pageFactory.basePage.loginBasedOnRole(role);

});

Then('user should be on products page', async ({pageFactory}) => {
  const isValid = await pageFactory.productsPage.isOnProductsPage();
  await expect(isValid).toBeTruthy();
});
