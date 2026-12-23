import { expect, test } from "@playwright/test";

test.describe("Files for AI assistants", () => {
  test("llms.txt should cover results, experience and skills", async ({
    request,
  }) => {
    const response = await request.get("/llms.txt");
    expect(response.ok()).toBe(true);
    const text = await response.text();
    for (const heading of [
      "Measured results:",
      "AI delivery workflow:",
      "Experience:",
      "Skills:",
      "Recommendations from LinkedIn:",
      "Awards:",
      "Education:",
    ]) {
      expect(text).toContain(heading);
    }
    expect(text).not.toMatch(/undefined|\[object Object\]|\*\*/);
  });

  test("every post in llms.txt should have a Markdown copy", async ({
    request,
  }) => {
    const text = await (await request.get("/llms.txt")).text();
    const paths = [...text.matchAll(/hiteshshetty\.com(\/blogs\/[^)]+\.md)/g)];
    expect(paths.length).toBeGreaterThanOrEqual(5);
    for (const [, path] of paths) {
      const response = await request.get(path);
      expect(response.ok(), path).toBe(true);
      expect(await response.text()).toMatch(/^# .+\n\n> .+/);
    }
  });

  test("a post should link to its Markdown copy", async ({ page }) => {
    await page.goto("/blogs/how-two-factor-authentication-works-deep-dive");
    await expect(
      page.locator('link[rel="alternate"][type="text/markdown"]'),
    ).toHaveAttribute(
      "href",
      "https://hiteshshetty.com/blogs/how-two-factor-authentication-works-deep-dive.md",
    );
  });
});
