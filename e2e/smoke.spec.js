// Smoke test: does RepPlate load in a real browser without errors?
import { test, expect } from "@playwright/test";

test("home page loads without JavaScript errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/");
  await expect(page).toHaveTitle(/RepPlate/);
  await expect(page.getByRole("heading", { name: "RepPlate" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Google|demo/i })).toBeVisible();

  expect(errors).toEqual([]);
});

test("PWA manifest is valid", async ({ request }) => {
  const res = await request.get("/manifest.webmanifest");
  expect(res.ok()).toBeTruthy();
  const manifest = await res.json();
  expect(manifest.short_name).toBe("RepPlate");
  expect(manifest.icons.length).toBeGreaterThan(0);
});