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

  test("should display Virtual IG project", async ({ page }) => {
    const virtualIGCard = page.getByTestId("project-card-virtual-ig");
    await expect(virtualIGCard).toBeVisible();

    const projectHeading = virtualIGCard.getByRole("heading", {
      name: "Virtual IG",
      level: 3,
    });
    await expect(projectHeading).toBeVisible();

    await expect(
      virtualIGCard.getByTestId("project-owner-virtual-ig"),
    ).toHaveText("My own project");
    await expect(virtualIGCard).toContainText(
      "Interviewer and candidate edit the same code live",
    );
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

  test("should put Visual Editor first and AI Assistant second", async ({
    page,
  }) => {
    const cards = page
      .getByTestId("featured-projects-section")
      .getByRole("article");
    await expect(cards).toHaveCount(4);
    await expect(cards.nth(0)).toContainText("Visual Editor");
    await expect(cards.nth(1)).toContainText("AI Assistant");
    await expect(cards.nth(1)).toContainText("My part: co-led the build");
    await expect(cards.nth(1)).toContainText("At Contentstack");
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

    await expect(
      visualEditingCard.getByTestId("project-owner-visual-editing-platform"),
    ).toHaveText("At Contentstack");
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
