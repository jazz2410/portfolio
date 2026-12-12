import { expect, test } from '@playwright/test';

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport, reducedMotion: 'reduce' });

    test('introduces Tajinder and his automation focus with a loaded portrait', async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto('/');
      await expect(page).toHaveTitle(/Tajinder Dhaliwal/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Tajinder Dhaliwal\.?$/);
      await expect(page.getByText('AI agents', { exact: true }).first()).toBeVisible();
      await expect.poll(() => page.getByRole('img', { name: 'Portrait of Tajinder Dhaliwal' }).evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      expect(errors).toEqual([]);
    });

    test('navigation reaches real sections and contact links are actionable', async ({ page }) => {
      await page.goto('/');
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await nav.getByRole('link', { name: 'Work' }).click();
      await expect(page).toHaveURL(/#work$/);
      await expect(page.getByRole('heading', { name: 'Documentation at the push of a button' })).toBeVisible();
      await nav.getByRole('link', { name: 'About' }).click();
      await expect(page).toHaveURL(/#about$/);
      await nav.getByRole('link', { name: 'Contact' }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.getByRole('link', { name: /Email me/ })).toHaveAttribute('href', /^mailto:/);
      await expect(page.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/jazz2410');
    });
  });
}

test('keyboard users can skip directly to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});
