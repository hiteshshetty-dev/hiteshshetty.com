import { expect, test } from "@playwright/test";

test.describe("Homepage - Impact, Workflow, Writing and Contact", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("should show before and after values for each result", async ({
    page,
  }) => {
    const latency = page.getByTestId("impact-auth-latency");
    await expect(latency).toContainText("54%");
    await expect(latency).toContainText("154 ms");
    await expect(latency).toContainText("71 ms");
  });

  test("should link the CI result to its blog post", async ({ page }) => {
    await page
      .getByTestId("impact-ci-sharding")
      .getByRole("link", { name: "Read how I did it" })
      .click();
    await expect(page).toHaveURL(/\/blogs\/test-sharding/);
  });

  test("should show the AI workflow stages and results", async ({ page }) => {
    const workflow = page.getByTestId("workflow-section");
    await expect(workflow.getByRole("listitem")).toHaveText([
      /Planning/,
      /Architecture/,
      /Coding/,
      /Code review/,
      /QA/,
      /SRE/,
    ]);
    await expect(workflow).toContainText("3.2 days");
    await expect(workflow).toContainText("150+ tickets");

    await page.goto("/projects#ai-workflow");
    await expect(
      page.getByRole("dialog", { name: "AI Agent Workflow" }),
    ).toContainText("A person approves every stage");
  });

  test("should show three chosen posts", async ({ page }) => {
    const posts = page.getByTestId("writing-section");
    await expect(posts.getByRole("heading", { level: 3 })).toHaveCount(3);
    await expect(page.getByTestId("writing-view-all-link")).toHaveAttribute(
      "href",
      "/blogs",
    );
  });

  test("should have an email link in the contact section", async ({ page }) => {
    await expect(page.getByTestId("contact-email-link")).toHaveAttribute(
      "href",
      "mailto:hitesh.shetty2011@gmail.com",
    );
  });
});
