import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/projects",
  "/blogs",
  "/blogs/test-sharding-cut-our-ci-wait-from-15-minutes-to-4",
];

test.describe("Accessibility tree", () => {
  for (const path of PAGES) {
    test(`should be well-formed on ${path}`, async ({ page }) => {
      await page.goto(path);

      const problems = await page.evaluate(() => {
        const found: string[] = [];

        for (const svg of document.querySelectorAll('svg[role="img"]')) {
          const named =
            svg.hasAttribute("aria-label") || svg.querySelector("title");
          if (!named && !svg.closest('[aria-hidden="true"]')) {
            found.push(
              `icon without a name: ${svg.parentElement?.outerHTML.slice(0, 120)}`,
            );
          }
        }

        // <dl> may hold <dt>, <dd>, or <div> groups holding only those two.
        for (const list of document.querySelectorAll("dl")) {
          for (const child of list.children) {
            const items =
              child.tagName === "DIV" ? [...child.children] : [child];
            if (!items.every((item) => ["DT", "DD"].includes(item.tagName))) {
              found.push(
                `stray element in <dl>: ${child.outerHTML.slice(0, 120)}`,
              );
            }
          }
        }

        return found;
      });

      expect(problems).toEqual([]);
    });
  }
});
