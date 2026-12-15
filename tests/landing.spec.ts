import { test, expect } from '@playwright/test';

test('merchant can correct errors and sign up exactly once without navigation', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.set(window, 'dataLayer', [{ event: 'existing' }]);
  });
  await page.goto('./');
  const headline = page.getByRole('heading', { level: 1 });
  await expect(headline).toHaveText('Sell in 30 languages by Friday');
  const name = page.getByRole('textbox', { name: /name/i });
  const email = page.getByRole('textbox', { name: /email/i });
  const submit = page.locator('form button[type=submit]');
  const events = () => page.evaluate(() => Reflect.get(window, 'dataLayer'));
  const fits = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  };
  await fits();
  await submit.click();
  await expect(name).toBeFocused();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await name.fill('   ');
  await email.fill('missing-at-sign');
  await submit.click();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await fits();
  await name.fill('Alex');
  await email.press('Enter');
  await expect(email).toBeFocused();
  expect(await events()).toEqual([{ event: 'existing' }]);
  await email.fill('alex@example.com');
  const initialTime = await page.evaluate(() => performance.timeOrigin);
  await email.press('Enter');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: /.+/ })).toBeVisible();
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(initialTime);
  expect(await events()).toEqual([{ event: 'existing' }, { event: 'generate_lead', plan: 'starter' }]);
  await fits();
});
