import * as path from "path";
import * as fs from "fs";
import * as dotenv from "dotenv";

export function loadEnv(envName: string) {
  const candidates = [
    path.resolve(process.cwd(), `.env.${envName}`),
    path.resolve(process.cwd(), "env", `.env.${envName}`), // 
  ];

  const found = candidates.find(fs.existsSync);

  if (found) {
    dotenv.config({ path: found });
    console.log(`[env] Loaded: ${found}`); // helpful debug
  } else {
    throw new Error(
      `[env] File not found. Tried: ${candidates.join(" , ")}`
    );
  }
}