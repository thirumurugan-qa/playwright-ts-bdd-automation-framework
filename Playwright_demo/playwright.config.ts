import { chromium, defineConfig, devices, firefox } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const testDir = defineBddConfig({
  features: "tests/features/**.feature",
  steps: ["tests/stepDefinitions/**.steps.ts", "tests/fixtures/fixture.ts"],
});

const browserName = (process.env.BROWSER || "chrome").toLowerCase();
const headless = (process.env.HEADLESS || "false").toLowerCase() === "true";

const browserMap: Record<string, any> = {
  chrome: devices["Desktop Chrome"],
  chromium: devices["Desktop Chrome"],
  firefox: devices["Desktop Firefox"],
  safari: devices["Desktop Safari"],
  webkit: devices["Desktop Safari"],
};

const selected = browserMap[browserName] ?? devices["Desktop Chrome"];

export default defineConfig({
  testDir,
  reporter: [["html"], ["allure-playwright"]],
  timeout: 60_000,
  workers: 1,

  projects: [
    {
      name: "dev",
      metadata: { env: "dev" },
      use: {
        headless,
        ...selected,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
        video: "off",
      },
    },
    {
      name: "sqa",
      metadata: { env: "sqa" },
      use: {
        headless,
        ...selected,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
        video: "off",
      },
    },
  ],
});
