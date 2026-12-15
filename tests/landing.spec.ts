import { test, expect } from "@playwright/test";

test("merchant can correct errors and sign up exactly once without navigation", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Reflect.set(window, "dataLayer", [{ event: "existing" }]);
  });
  await page.goto("./");
  const headline = page.getByRole("heading", { level: 1 });
  await expect(headline).toHaveText("Sell in 30 languages by Friday");
  const name = page.getByRole("textbox", { name: /name/i });
  const email = page.getByRole("textbox", { name: /email/i });
  const submit = page.locator("form button[type=submit]");
  const events = () => page.evaluate(() => Reflect.get(window, "dataLayer"));
  const fits = async () => {
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  };
  await fits();
  await submit.click();
  await expect(name).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await name.fill("   ");
  await email.fill("missing-at-sign");
  await submit.click();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await fits();
  await name.fill("Alex");
  await email.press("Enter");
  await expect(email).toBeFocused();
  expect(await events()).toEqual([{ event: "existing" }]);
  await email.fill("alex@example.com");
  const initialTime = await page.evaluate(() => performance.timeOrigin);
  await email.press("Enter");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("status").filter({ hasText: /.+/ }),
  ).toBeVisible();
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(initialTime);
  expect(await events()).toEqual([
    { event: "existing" },
    { event: "generate_lead", plan: "starter" },
  ]);
  await fits();
});

test("storefront changes language without submitting a lead", async ({
  page,
}) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const demo = page.getByRole("region", { name: "Example storefront" });
  await expect(demo).not.toContainText("Demo cart");
  await expect(page.locator("#benefits article")).toHaveCount(3);
  for (const [language, product, action] of [
    ["English", "Crescent bag", "Add to cart"],
    ["Español", "Bolso media luna", "Añadir al carrito"],
    ["Français", "Sac croissant", "Ajouter au panier"],
  ]) {
    await demo.getByRole("button", { name: language }).click();
    await expect(demo).toContainText(product);
    await expect(demo.getByRole("button", { name: action })).toBeVisible();
    await expect(demo).toContainText("$49");
  }
  await demo.getByRole("button", { name: "Ajouter au panier" }).click();
  await expect(demo).toContainText("Ajouté au panier");
  expect(
    await page.evaluate(() => Reflect.get(window, "dataLayer")),
  ).toBeUndefined();
});

test("footer questions and section links work with a keyboard", async ({
  page,
}) => {
  await page.goto("./");
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.locator("details")).toHaveCount(3);
  for (const item of await footer.locator("details").all()) {
    const summary = item.locator("summary");
    await summary.press("Enter");
    await expect(item.locator("p")).toBeVisible();
    await summary.press("Enter");
    await expect(item.locator("p")).toBeHidden();
  }
  for (const target of [
    "translation",
    "benefits",
    "pricing",
    "signup",
    "top",
  ]) {
    const link = footer.locator(`a[href="#${target}"]`).last();
    await link.scrollIntoViewIfNeeded();
    await link.press("Enter");
    await expect(page).toHaveURL(new RegExp("#" + target + "$"));
    await expect(page.locator("#" + target)).toBeInViewport();
  }
});
