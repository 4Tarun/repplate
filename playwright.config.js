/* global process */
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:8080",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "npx http-server public -p 8080 -s",
    url: "http://localhost:8080",
    reuseExistingServer: !process.env.CI
  }
});