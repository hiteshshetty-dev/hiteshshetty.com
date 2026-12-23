import { expect, test } from "@playwright/test";

test.describe("Homepage - Hero Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load homepage with correct URL", async ({ page }) => {
    await expect(page).toHaveURL(/\/$/);
    await expect(page).toHaveTitle(/Hitesh Shetty/);
  });

  test("should load the profile image", async ({ page }) => {
    const image = page.getByTestId("hero-profile-image").locator("img");
    await expect(image).toBeVisible();
    await expect
      .poll(() =>
        image.evaluate((el: HTMLImageElement) =>
          el.complete ? el.naturalWidth : 0,
        ),
      )
      .toBeGreaterThan(0);
  });

  test("should have working hero section links", async ({ page }) => {
    const links = {
      "hero-email-link": "mailto:hitesh.shetty2011@gmail.com",
      "hero-resume-link": "/documents/resume.pdf",
      "hero-github-link": "https://github.com/hiteshshetty-dev",
      "hero-linkedin-link": "https://linkedin.com/in/hiteshshetty-dev",
    };
    for (const [testId, href] of Object.entries(links)) {
      const link = page.getByTestId(testId);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
    }
  });

  test("should show the main button without scrolling on a small phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.getByTestId("hero-email-link")).toBeInViewport({
      ratio: 1,
    });
  });
});
