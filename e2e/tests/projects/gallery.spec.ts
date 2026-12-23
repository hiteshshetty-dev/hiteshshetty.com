import { expect, test } from "@playwright/test";

test("project recording should load only after pressing play", async ({
  page,
}) => {
  const recordings: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (url.includes("offline-detector.gif") && !url.includes("frame=1")) {
      recordings.push(url);
    }
  });

  await page.goto("/projects");
  await page
    .getByRole("button", { name: "View project details: Offline Detector" })
    .click();

  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Previous image" }).click();
  const play = dialog.getByRole("button", { name: /Play recording/ });
  await expect(play).toBeVisible();
  expect(recordings).toHaveLength(0);

  await play.click();
  await expect.poll(() => recordings.length).toBeGreaterThan(0);

  // The same button stops it, so keyboard focus is never lost.
  const stop = dialog.getByRole("button", { name: "Stop recording" });
  await expect(stop).toBeVisible();
  await stop.press("Enter");
  await expect(play).toBeVisible();
  await expect(play).toBeFocused();
});

test("project details should have their own link", async ({ page }) => {
  await page.goto("/projects#virtual-ig");
  const dialog = page.getByRole("dialog", { name: "Virtual IG" });
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/projects$/);
});

test("pages should also work with a trailing slash", async ({ request }) => {
  for (const path of ["/blogs/index.html", "/projects/index.html"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});
