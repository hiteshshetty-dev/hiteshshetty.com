import { expect, test } from "@playwright/test";

const categories = [
  { id: "frontend", logos: 8, sample: "TypeScript", more: "Module Federation" },
  { id: "backend", logos: 6, sample: "NestJS", more: "gRPC" },
  { id: "cloud-and-devops", logos: 6, sample: "Kubernetes", more: "Lambda" },
  { id: "ai", logos: 5, sample: "Claude Code" },
  { id: "testing", logos: 4, sample: "Playwright" },
];

test.describe("Homepage - Skills Section", () => {
  for (const category of categories) {
    test(`should show a logo for every ${category.id} skill`, async ({
      page,
    }) => {
      await page.goto("/");
      const card = page.getByTestId(`skills-${category.id}`);
      await expect(card.locator("li")).toHaveCount(category.logos);
      await expect(card.locator("li svg")).toHaveCount(category.logos);
      await expect(card).toContainText(category.sample);
      if (category.more) await expect(card).toContainText(category.more);
    });
  }
});
