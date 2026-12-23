import { expect, test } from "@playwright/test";

test.describe("Homepage - Experience Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should show the heading, description and company", async ({ page }) => {
    const section = page.getByTestId("professional-experience-section");
    await expect(
      section.getByRole("heading", { name: "Experience", level: 2 }),
    ).toBeVisible();
    await expect(page.getByTestId("experience-description")).toContainText(
      "At Contentstack since 2020",
    );
    await expect(
      section.getByRole("heading", { name: "Contentstack", level: 3 }),
    ).toBeVisible();
    await expect(section.getByText("Virar, India")).toBeVisible();
  });

  test("should show the current role in full", async ({ page }) => {
    const role = page.getByTestId("role-senior-software-engineer-2");
    await expect(
      role.getByRole("heading", { name: "Senior Software Engineer II" }),
    ).toBeVisible();
    await expect(role.getByText("Manage 5 direct reports")).toBeVisible();
  });

  test("should open each earlier role on click", async ({ page }) => {
    const roles = {
      "senior-software-engineer-1": "OpenAI API",
      "software-engineer-2": "copy-on-write",
      "associate-software-engineer": "block-level diffs",
      "fullstack-consultant": "paste from Google Docs and Word",
    };
    for (const [uuid, text] of Object.entries(roles)) {
      const role = page.getByTestId(`role-${uuid}`);
      await expect(role.getByRole("heading", { level: 4 })).toBeVisible();
      await expect(role.getByText(text)).toBeHidden();
      await role.locator("summary").click();
      await expect(role.getByText(text)).toBeVisible();
    }
  });
});
