// @ts-check
const { test, expect } = require("@playwright/test");

test("index page renders correctly", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Ynda Jas (she/they)");
  await expect(page.locator("h1")).toHaveText("Hello, world!");
  await expect(page.locator("h2")).toHaveText([
    "Current things",
    "Things that I'd like to be more current",
    "Sometimes things",
    "Things that once were",
    "Things that are trival",
  ]);
  await expect(page.locator("img")).toHaveCount(5);
  await expect(page.locator("footer p")).toHaveCount(2);
});

test("writing page renders correctly", async ({ page }) => {
  await page.goto("/writing");

  await expect(page).toHaveTitle("Writing - Ynda Jas (she/they)");
  await expect(page.locator("h1")).toHaveText("Things I've written");
  await expect(page.locator("h2")).toHaveText(["Prose", "Poetry"]);
  await expect(page.locator("footer p")).toHaveCount(2);
});

test("other things page renders correctly", async ({ page }) => {
  await page.goto("/other-things");

  await expect(page).toHaveTitle("Other things - Ynda Jas (she/they)");
  await expect(page.locator("h1")).toHaveText(
    "Other things on this domain",
  );
  await expect(page.locator("main a:first-of-type")).toHaveText([
    "colour colour colour",
    "MMXXVI",
    "wherewords",
    "An interactive archive of my tweets.",
    "Sexuality in a non-binary world",
  ]);
  await expect(page.locator("footer p")).toHaveCount(2);
});

