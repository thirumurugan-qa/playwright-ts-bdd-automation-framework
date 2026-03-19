import { test as base } from "playwright-bdd";
import { PageFactory } from "../pages/pageFactory";
import {loadEnv} from "../config/envLoader";


type PageFixtures = {
  pageFactory: PageFactory;
};

export const test = base.extend<PageFixtures>({
  pageFactory: async ({ page }, use,testInfo) => {
    const envName = (testInfo.project.metadata as any)?.env ??
    process.env.PW_PROJECT_ENV ?? "dev";

    loadEnv(String(envName).toLowerCase());
    const factory = new PageFactory(page);
    await use(factory);
  },
});

export const expect = test.expect;