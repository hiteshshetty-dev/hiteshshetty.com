import { expect, test } from "@playwright/test";

test.describe("Homepage - Featured Projects Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("should display Featured Projects section", async ({ page }) => {
    const featuredProjectsSection = page.getByTestId(
      "featured-projects-section",
    );
    await expect(featuredProjectsSection).toBeVisible();

    const sectionHeading = page.getByRole("heading", {
      name: "Featured projects",
      level: 2,
    });
    await expect(sectionHeading).toBeVisible();
  });

  test("should display section description", async ({ page }) => {
    const description = page.getByTestId("featured-projects-description");
    await expect(description).toBeVisible();
    await expect(description).toContainText(
      "Two editors I built at Contentstack",
    );
  });

  test("should display Virtual IG project", async ({ page }) => {
    const virtualIGCard = page.getByTestId("project-card-virtual-ig");
    await expect(virtualIGCard).toBeVisible();

    const projectHeading = virtualIGCard.getByRole("heading", {
      name: "Virtual IG",
      level: 3,
    });
    await expect(projectHeading).toBeVisible();

    const projectType = virtualIGCard.getByTestId(
      "project-type-tag-virtual-ig",
    );
    await expect(projectType).toBeVisible();
    await expect(projectType).toContainText("Personal");

    const subtitle = virtualIGCard.getByTestId("project-subtitle-virtual-ig");
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toContainText("Real-time Interview Platform");
  });

  test("should have Demo link for Virtual IG project", async ({ page }) => {
    const virtualIGCard = page.getByTestId("project-card-virtual-ig");
    const demoLink = virtualIGCard.getByTestId("project-demo-link-virtual-ig");
    await expect(demoLink).toBeVisible();
    await expect(demoLink).toHaveAttribute(
      "href",
      /virtual-ig-ui\.vercel\.app/,
    );
  });

  test("should display Offline Detector project", async ({ page }) => {
    const offlineDetectorCard = page.getByTestId(
      "project-card-offline-detector",
    );
    await expect(offlineDetectorCard).toBeVisible();

    const projectHeading = offlineDetectorCard.getByRole("heading", {
      name: "Offline Detector",
      level: 3,
    });
    await expect(projectHeading).toBeVisible();

    const subtitle = offlineDetectorCard.getByTestId(
      "project-subtitle-offline-detector",
    );
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toContainText("Open-Source npm Package");
  });

  test("should have GitHub, Demo, and npm links for Offline Detector", async ({
    page,
  }) => {
    const offlineDetectorCard = page.getByTestId(
      "project-card-offline-detector",
    );

    const githubLink = offlineDetectorCard.getByTestId(
      "project-github-link-offline-detector",
    );
    await expect(githubLink).toBeVisible();
    await expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/hiteshshetty-dev/offline-detector",
    );

    const demoLink = offlineDetectorCard.getByTestId(
      "project-demo-link-offline-detector",
    );
    await expect(demoLink).toBeVisible();
    await expect(demoLink).toHaveAttribute(
      "href",
      "https://hiteshshetty-dev.github.io/offline-detector/",
    );

    const npmLink = offlineDetectorCard.getByTestId(
      "project-npm-link-offline-detector",
    );
    await expect(npmLink).toBeVisible();
    await expect(npmLink).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/offline-detector",
    );
  });

  test("should display Visual Editor project", async ({ page }) => {
    const visualEditingCard = page.getByTestId(
      "project-card-visual-editing-platform",
    );
    await expect(visualEditingCard).toBeVisible();

    const projectHeading = visualEditingCard.getByRole("heading", {
      name: "Visual Editor",
      level: 3,
    });
    await expect(projectHeading).toBeVisible();

    const projectType = visualEditingCard.getByTestId(
      "project-type-tag-visual-editing-platform",
    );
    await expect(projectType).toBeVisible();
    await expect(projectType).toContainText("Professional");

    const companyTag = visualEditingCard.getByTestId(
      "project-company-tag-visual-editing-platform",
    );
    await expect(companyTag).toBeVisible();
    await expect(companyTag).toContainText("@ Contentstack");
  });

  test("should open the project details from the homepage card", async ({
    page,
  }) => {
    const card = page.getByTestId("project-card-visual-editing-platform");
    await card
      .getByRole("link", { name: "Visual Editor", exact: true })
      .click();
    await expect(page).toHaveURL(/\/projects#visual-editing-platform$/);

    const dialog = page.getByRole("dialog", { name: "Visual Editor" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("sandboxed iframe");
  });

  test("should link Contentstack projects to their product pages", async ({
    page,
  }) => {
    await expect(
      page.getByTestId("project-docs-link-visual-editing-platform"),
    ).toHaveAttribute("href", /contentstack\.com\/docs\/.*visual-editor/);
    await expect(
      page.getByTestId("project-docs-link-json-rich-text-editor"),
    ).toHaveAttribute("href", /contentstack\.com\/docs\/.*json-rich-text/);
  });

  test("should display JSON Rich Text Editor project", async ({ page }) => {
    const jsonRTECard = page.getByTestId("project-card-json-rich-text-editor");
    await expect(jsonRTECard).toBeVisible();

    const projectHeading = jsonRTECard.getByRole("heading", {
      name: "JSON Rich Text Editor",
      level: 3,
    });
    await expect(projectHeading).toBeVisible();
  });

  test("should have 'All projects' link", async ({ page }) => {
    const viewAllLink = page.getByTestId("featured-projects-view-all-link");
    await expect(viewAllLink).toBeVisible();
    await expect(viewAllLink).toHaveAttribute("href", "/projects");
  });
});
