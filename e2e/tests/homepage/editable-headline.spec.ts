import { expect, test } from "@playwright/test";

const ORIGINAL =
  "I build visual editors, and the AI workflows that help ship them.";

test.describe("Homepage - Editable headline", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("should let a visitor edit the headline and reset it", async ({
    page,
  }) => {
    const headline = page.getByTestId("hero-headline-text");
    const button = page.getByTestId("hero-headline-edit");
    const note = page.getByTestId("hero-headline-note");
    await expect(headline).toHaveText(ORIGINAL);
    await expect(note).toBeHidden();

    await headline.click();
    await expect(note).toContainText(
      "What you're doing right now is what I build.",
    );
    const field = page.getByRole("textbox", { name: "Headline" });
    await expect(field).toBeFocused();
    await field.fill("I was here");
    await button.click();
    await expect(field).toBeHidden();
    await expect(headline).toHaveText("I was here");
    await expect(note).toBeVisible();

    await page.getByTestId("hero-headline-reset").click();
    await expect(headline).toHaveText(ORIGINAL);
    await expect(button).toHaveText("Edit this headline");
    await expect(note).toBeHidden();
  });

  test("should work from the keyboard", async ({ page }) => {
    const headline = page.getByTestId("hero-headline-text");
    const button = page.getByTestId("hero-headline-edit");
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(headline).toBeFocused();
    await page.keyboard.type(" Really.");
    await page.keyboard.press("Enter");
    await expect(headline).toHaveText(`${ORIGINAL} Really.`);
    await expect(button).toBeFocused();

    // Escape throws the edit away.
    await page.keyboard.press("Enter");
    await page.keyboard.type(" Again.");
    await page.keyboard.press("Escape");
    await expect(headline).toHaveText(ORIGINAL);
  });

  test("should never keep an edit or an empty headline", async ({ page }) => {
    const headline = page.getByTestId("hero-headline-text");
    await headline.click();
    await page.getByRole("textbox", { name: "Headline" }).fill("");
    await page.getByTestId("hero-headline-edit").click();
    await expect(headline).toHaveText(ORIGINAL);

    await headline.click();
    await page.getByRole("textbox", { name: "Headline" }).fill("Changed");
    await page.reload();
    await expect(headline).toHaveText(ORIGINAL);
  });
});
