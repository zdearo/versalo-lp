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
  await email.fill("alex@example.com");
  await submit.click();
  await expect(page.locator("#name-error")).toBeVisible();
  expect(await events()).toEqual([{ event: "existing" }]);

  await name.fill("Alex");
  for (const invalid of [
    "",
    "missing-at-sign",
    "a@shop",
    "a..b@example.com",
    "a,b@example.com",
    "a@-shop.com",
  ]) {
    await email.fill(invalid);
    await email.press("Enter");
    await expect(email).toBeFocused();
    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.getByRole("status")).toBeHidden();
    expect(await events()).toEqual([{ event: "existing" }]);
  }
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

test("mobile content fits the viewport through language and FAQ changes", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "phone", "Mobile layout");
  await page.goto("./", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 430, 540, 760, 844]) {
    await page.setViewportSize({ width, height: width >= 540 ? 390 : 844 });
    for (const language of ["Español", "English", "Français"]) {
      await page.getByRole("button", { name: language }).click();
      const dimensions = await page.evaluate(() => {
        const root = document.documentElement;
        return [root.clientWidth, root.scrollWidth, document.body.scrollWidth];
      });
      expect(dimensions).toEqual([width, width, width]);
    }
    if (width <= 760) {
      const bag = await page.locator(".bag").boundingBox();
      const cta = await page.locator(".action").boundingBox();
      // The top 7% of the bag photo is empty background.
      expect(bag!.y + bag!.height * 0.07).toBeGreaterThan(cta!.y + cta!.height);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const summary of await page.locator("summary").all())
    await summary.click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("page language controls copy, links, metadata, demo and signup", async ({
  page,
  baseURL,
}) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const picker = page.locator(".picker");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await picker.locator("summary").press("Enter");
  await picker.locator("summary").press("Escape");
  await expect(picker.locator("a").first()).toBeHidden();
  for (const [lang, path, name, invalid, success] of [
    ["pt-BR", "pt/", "Nome", "Digite um e-mail válido", "Seu cadastro"],
    ["es", "es/", "Nombre", "Escribe un correo válido", "Tu registro"],
    ["fr", "fr/", "Nom", "Saisissez une adresse valide", "Votre inscription"],
    ["en", "", "Name", "Use a valid email", "Your Starter signup"],
  ]) {
    await picker.locator("summary").click();
    await picker.locator('a[lang="' + lang + '"]').click();
    await expect(page).toHaveURL(new URL(path, baseURL).href);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://versalo.982293238.xyz/" + path,
    );
    await expect(page.locator("link[hreflang]")).toHaveCount(5);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      await page.title(),
    );
    await expect(page.locator('label[for="name"]')).toHaveText(name);
    await expect(page.locator(".example")).toHaveAttribute(
      "lang",
      lang.slice(0, 2),
    );
    await page.locator("#name").fill("Alex");
    await page.locator("#email").fill("invalid");
    await page.locator("form button").click();
    await expect(page.locator("#email-error")).toContainText(invalid);
    expect(
      await page.evaluate(() => Reflect.get(window, "dataLayer")),
    ).toBeUndefined();
    await page.locator("#email").fill("alex@example.com");
    await page.locator("form button").click();
    await expect(page.getByRole("status")).toContainText(success);
    expect(await page.evaluate(() => Reflect.get(window, "dataLayer"))).toEqual(
      [{ event: "generate_lead", plan: "starter" }],
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    ).toBe(true);
  }
});
