import { expect, test } from "@playwright/test";

const projects = [
  {
    uuid: "contentstack-live-preview-utils",
    name: "Live Preview SDK",
    role: "Maintainer",
    metric: "35k+ weekly",
    url: "https://github.com/contentstack/live-preview-sdk",
  },
  {
    uuid: "contentstack-json-rte-serializer",
    name: "JSON RTE Serializer",
    role: "Author",
    metric: "20k+ weekly",
    url: "https://github.com/contentstack/json-rte-serializer",
  },
  {
    uuid: "slate-js",
    name: "Slate.js",
    role: "Contributor",
    metric: "30k+",
    url: "https://github.com/ianstormtaylor/slate/pulls?q=is%3Apr+author%3Ahiteshshetty-dev",
  },
  {
    uuid: "stylex",
    name: "StyleX",
    role: "Contributor",
    metric: "10k+",
    url: "https://github.com/facebook/stylex/pulls?q=is%3Apr+author%3Ahiteshshetty-dev",
  },
];

test.describe("Homepage - Open Source Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should show the heading and description", async ({ page }) => {
    const section = page.getByTestId("open-source-section");
    await expect(
      section.getByRole("heading", { name: "Open source", level: 2 }),
    ).toBeVisible();
    await expect(page.getByTestId("open-source-description")).toContainText(
      "maintain two npm packages",
    );
  });

  for (const project of projects) {
    test(`should show ${project.name} with role, size and link`, async ({
      page,
    }) => {
      const card = page.getByTestId(`open-source-${project.uuid}`);
      await expect(
        card.getByRole("heading", { name: project.name, level: 3 }),
      ).toBeVisible();
      await expect(card).toContainText(project.role);
      await expect(card).toContainText(project.metric);
      await expect(card).toHaveAttribute("href", project.url);
    });
  }

  test("should show the Meta logo on StyleX, and no pull request counts", async ({
    page,
  }) => {
    const logo = page.getByTestId("open-source-stylex").locator("img");
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute("src", /meta-logomark/);
    await expect(page.getByTestId("open-source-section")).not.toContainText(
      /pull request/i,
    );
  });

  test("should have GitHub profile link", async ({ page }) => {
    await expect(
      page.getByTestId("open-source-github-profile-link"),
    ).toHaveAttribute("href", "https://github.com/hiteshshetty-dev");
  });
});
