
import { test, expect } from "@playwright/test";

test.describe("Live Application Health Check", () => {
  test("should load the configured application successfully", async ({
    page,
  }) => {
    const response = await page.goto("/");

    // Verify the server responds successfully.
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(200);

    // Verify the browser reached the expected application.
    await expect(page).toHaveURL(
      /shop-zone-ecommerce-demo\.vercel\.app/
    );

    // Verify the page has loaded.
    await expect(page.locator("body")).toBeVisible();

    console.log("LIVE APPLICATION STATUS: ONLINE");
    console.log(`Application URL: ${page.url()}`);
  });
});
