import { expect, test } from "@playwright/test";

test("should host every width of the first screenshots", async ({
  page,
  request,
}) => {
  await page.goto("/projects");
  await expect(
    page.getByRole("img", { name: "Screenshot of AI Assistant" }),
  ).toHaveAttribute("loading", "eager");

  const urls: string[] = [];
  for (const title of ["AI Assistant", "Visual Editor"]) {
    const srcset = await page
      .getByRole("img", { name: `Screenshot of ${title}` })
      .getAttribute("srcset");
    urls.push(...(srcset ?? "").split(", ").map((e) => e.split(" ")[0]));
  }
  expect(urls).toHaveLength(8);
  for (const url of urls) {
    // Same site: a second connection made this the slowest image on phones.
    expect(url).toMatch(/^\/images\/projects\//);
    const response = await request.get(url);
    expect(response.headers()["content-type"]).toBe("image/webp");
  }
});
