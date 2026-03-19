import type { FullConfig } from "@playwright/test";
import { promisify } from "util";
import { exec } from "child_process";

const execAsync = promisify(exec);

export default async function globalTeardown(config: FullConfig) {
  try {
    const { stdout } = await execAsync(
      "npx allure generate allure-results --clean --single-file -o allure-report",
    );
    console.log("Allure report generated successfully:");
    console.log(stdout);
  } catch (error: any) {
    console.error(`Error generating Allure report: ${error.message}`);
  }
}
