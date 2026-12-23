import { expect, test } from "@playwright/test";

const recommendations = [
  {
    uuid: "rec-003",
    name: "Faraaz Biyabani",
    title: "Software Engineer I, Contentstack",
    excerpt: "Hitesh didn't just lead from the sidelines.",
    opening: "I had the privilege of working with Hitesh for two years",
    linkedIn: "https://www.linkedin.com/in/faraazb",
  },
  {
    uuid: "rec-002",
    name: "Deepak Kharah",
    title: "Senior Engineer II, Contentstack",
    excerpt: "a dependable professional who can stay calm",
    opening: "Hitesh and I started our career together in 2020",
    linkedIn: "https://www.linkedin.com/in/deepakkharah",
  },
  {
    uuid: "rec-001",
    name: "Ravi Lamkoti",
    title: "SWE III, Google",
    excerpt: "a person whom I would like to have in my team",
    opening: "I've been working with Hitesh right from college days",
    linkedIn: "https://www.linkedin.com/in/ravi-lamkoti",
  },
];

test.describe("Homepage - Recommendations Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should show the heading and description", async ({ page }) => {
    const section = page.getByTestId("recommendations-section");
    await expect(
      section.getByRole("heading", { name: "What teammates say", level: 2 }),
    ).toBeVisible();
    await expect(page.getByTestId("recommendations-description")).toContainText(
      "LinkedIn",
    );
  });

  test("should show Ravi's recommendation first", async ({ page }) => {
    await expect(
      page.getByTestId("recommendations-section").locator("figure").first(),
    ).toContainText("SWE III, Google");
  });

  for (const recommendation of recommendations) {
    test(`should show ${recommendation.name}'s recommendation`, async ({
      page,
    }) => {
      const quote = page.getByTestId(`recommendation-${recommendation.uuid}`);
      await expect(quote.locator("blockquote")).toContainText(
        recommendation.excerpt,
      );
      await expect(quote).toContainText(recommendation.title);
      await expect(quote.locator("img")).toBeVisible();
      await expect(
        quote.getByRole("link", { name: recommendation.name }),
      ).toHaveAttribute("href", recommendation.linkedIn);

      const fullText = quote.getByText(recommendation.opening);
      await expect(fullText).toBeHidden();
      await quote.locator("summary").click();
      await expect(fullText).toBeVisible();
    });
  }
});
