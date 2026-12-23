import { expect, test } from "@playwright/test";

const achievements = [
  {
    uuid: "above-and-beyond-award-3x",
    title: "Above and Beyond Award (3x)",
    year: "2023–2025",
    description: "Q1 2023, Q1 2025 and Q2 2025",
  },
  {
    uuid: "winner-of-devfest-2023",
    title: "Winner, DevFest 2023",
    year: "2023",
    description: "3D asset viewer",
  },
  {
    uuid: "winner-of-security-bug-bounty-2023",
    title: "Winner, Security Bug Bounty 2023",
    year: "2023",
    description: "high-severity production vulnerability",
  },
  {
    uuid: "winner-of-vcet-national-level-project-showcase",
    title: "Winner, VCET National Level Project Showcase",
    year: "2021",
    description: "certificate verification",
  },
  {
    uuid: "winner-of-elixir-open-source-software-demonstration",
    title: "Winner, Elixir Open Source Software Demonstration",
    year: "2020",
    description: "NGINX load balancing",
  },
];

test.describe("Homepage - Awards and Education Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should show the heading and description", async ({ page }) => {
    const section = page.getByTestId("achievements-section");
    await expect(
      section.getByRole("heading", { name: "Awards and education", level: 2 }),
    ).toBeVisible();
    await expect(page.getByTestId("achievements-description")).toContainText(
      "Company awards, a hackathon and a bug bounty",
    );
  });

  for (const achievement of achievements) {
    test(`should show ${achievement.title}`, async ({ page }) => {
      const row = page.getByTestId(`achievement-${achievement.uuid}`);
      await expect(
        row.getByRole("heading", { name: achievement.title, level: 3 }),
      ).toBeVisible();
      await expect(row).toContainText(achievement.year);
      await expect(row).toContainText(achievement.description);
    });
  }

  test("should show the degree", async ({ page }) => {
    const card = page.getByTestId("education-be-it");
    await expect(card).toContainText(
      "Bachelor of Engineering in Information Technology",
    );
    await expect(card).toContainText("Mumbai University");
  });
});
