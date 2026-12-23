import { expect, type Locator, type Page, test } from "@playwright/test";

// Viewport configurations
const viewports = [
  { name: "mobile-small", width: 360, height: 667 },
  { name: "mobile-large", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  // { name: "tablet-large", width: 820, height: 1180 },
  // { name: "desktop", width: 1280, height: 720 },
  { name: "desktop-large", width: 1920, height: 1080 },
];

// Helper function to scroll to a section by testid
async function scrollToSection(page: Page, testId: string) {
  const section = page.locator(`[data-testid="${testId}"]`).first();
  await section.scrollIntoViewIfNeeded();
  return section;
}

// Helper function to get grid column count
async function getGridColumnCount(gridSelector: Locator): Promise<number> {
  const gridTemplateColumns = await gridSelector.evaluate(
    (el: Element) => window.getComputedStyle(el).gridTemplateColumns,
  );
  return gridTemplateColumns.split(" ").length;
}

test.describe("Homepage - Responsive Design", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  viewports.forEach(({ name, width, height }) => {
    test.describe(`${name} (${width}x${height})`, () => {
      test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width, height });
        // Wait for header to be visible and layout to settle
        await page
          .locator('[data-testid="header"]')
          .waitFor({ state: "visible" });
      });

      test("should not scroll sideways", async ({ page }) => {
        for (const path of ["/", "/projects", "/blogs"]) {
          await page.goto(path);
          const { content, viewport } = await page.evaluate(() => ({
            content: document.documentElement.scrollWidth,
            viewport: document.documentElement.clientWidth,
          }));
          expect(content, path).toBeLessThanOrEqual(viewport);
        }
      });

      // Navigation Tests
      test("should display correct navigation layout", async ({ page }) => {
        const hamburger = page.locator('button[aria-label="Toggle menu"]');
        const desktopNavLink = page.locator(
          '[data-testid="header-nav-link-projects"]',
        );
        const mobileNavLink = page.locator(
          '[data-testid="header-mobile-nav-link-projects"]',
        );

        if (width < 768) {
          // Mobile: hamburger should be visible
          await expect(hamburger).toBeVisible();
          // Mobile nav links should be hidden initially (menu closed)
          await expect(mobileNavLink).toBeHidden();
        } else {
          // Tablet/Desktop: hamburger should be hidden, nav links visible
          await expect(hamburger).toBeHidden();
          await expect(desktopNavLink).toBeVisible();
        }
      });

      test("should toggle mobile menu on mobile viewports", async ({
        page,
      }) => {
        if (width < 768) {
          const hamburger = page.locator('button[aria-label="Toggle menu"]');
          const mobileNavLink = page.locator(
            '[data-testid="header-mobile-nav-link-projects"]',
          );
          const mobileEmailLink = page.locator(
            '[data-testid="header-mobile-email-link"]',
          );

          // Menu should be initially hidden or collapsed
          await expect(mobileNavLink).toBeHidden();

          // Click hamburger to open
          await hamburger.click();
          // Wait for mobile menu to be visible
          await page.waitForSelector(
            '[data-testid="header-mobile-nav-link-projects"]',
            { state: "visible" },
          );

          // Verify menu items are accessible after click
          await expect(mobileNavLink).toBeVisible();
          await expect(mobileEmailLink).toBeVisible();

          // Click again to close
          await hamburger.click();
          // Wait for menu to close
          await page.waitForSelector(
            '[data-testid="header-mobile-nav-link-projects"]',
            { state: "hidden" },
          );
        }
      });

      // Hero Section Tests
      test("should display Hero section with correct layout", async ({
        page,
      }) => {
        const heroSection = await scrollToSection(page, "hero-section");
        await expect(heroSection).toBeVisible();

        // Find the main grid container
        const heroGrid = heroSection.locator("div > div").first();
        const columnCount = await getGridColumnCount(heroGrid);

        if (width < 1024) {
          // Mobile and Tablet: 1 column
          expect(columnCount).toBe(1);
        } else {
          // Desktop: 2 columns
          expect(columnCount).toBe(2);
        }
      });

      // Featured Projects Section Tests
      test("should display Featured Projects with correct grid layout", async ({
        page,
      }) => {
        const projectsSection = await scrollToSection(
          page,
          "featured-projects-section",
        );
        await expect(projectsSection).toBeVisible();

        const projectsGrid = projectsSection.locator('[class*="grid"]').first();
        const columnCount = await getGridColumnCount(projectsGrid);

        if (width < 768) {
          // Mobile: 1 column
          expect(columnCount).toBe(1);
        } else if (width < 1024) {
          // Tablet: 2 columns
          expect(columnCount).toBe(2);
        } else {
          // Desktop: 3 columns
          expect(columnCount).toBe(3);
        }
      });

      // Workflow Section Tests
      test("should display workflow stages with correct grid layout", async ({
        page,
      }) => {
        const section = await scrollToSection(page, "workflow-section");
        const columnCount = await getGridColumnCount(section.locator("ol"));
        expect(columnCount).toBe(width < 640 ? 2 : width < 1024 ? 3 : 6);
      });

      // Recommendations Section Tests
      test("should display Recommendations section with correct grid layout", async ({
        page,
      }) => {
        const recommendationsSection = await scrollToSection(
          page,
          "recommendations-section",
        );
        await expect(recommendationsSection).toBeVisible();

        const recommendationsGrid = recommendationsSection
          .locator('[class*="grid"]')
          .first();
        const columnCount = await getGridColumnCount(recommendationsGrid);

        expect(columnCount).toBe(width < 1024 ? 1 : 2);
      });

      // Open Source Section Tests
      test("should display Open Source cards with correct grid layout", async ({
        page,
      }) => {
        const section = await scrollToSection(page, "open-source-section");
        const columnCount = await getGridColumnCount(section.locator("ul"));
        expect(columnCount).toBe(width < 768 ? 1 : width < 1280 ? 2 : 4);
      });
    });
  });
});
