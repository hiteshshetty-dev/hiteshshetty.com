import { expect, test } from "@playwright/test";

test("should host every width of the first project screenshot", async ({
  page,
  request,
}) => {
  await page.goto("/projects");
  const screenshot = page.getByRole("img", {
    name: "Screenshot of Visual Editor",
  });
  await expect(screenshot).toHaveAttribute("loading", "eager");

  const srcset = (await screenshot.getAttribute("srcset")) ?? "";
  const urls = srcset.split(", ").map((entry) => entry.split(" ")[0]);
  expect(urls).toHaveLength(4);
  for (const url of urls) {
    // Same site: a second connection made this the slowest image on phones.
    expect(url).toMatch(/^\/images\/projects\//);
    const response = await request.get(url);
    expect(response.headers()["content-type"]).toBe("image/webp");
  }
});
