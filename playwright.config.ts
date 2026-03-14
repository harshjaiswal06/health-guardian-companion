import type { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  testDir: "tests",
  timeout: 30000,
  use: {
    headless: true,
    baseURL: "http://localhost:8080",
  },
};

export default config;
