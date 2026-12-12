import { test, expect } from '@playwright/test';

for (const width of [320, 768, 1366]) {
  test(`language switch works across projects and CV at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/');
    await page.getByRole('tab', {name:'Deutsche Telekom'}).click();
    await page.getByRole('button', {name:'Deutsch'}).click({ timeout: 2000 });
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.getByRole('tabpanel')).toContainText('Schnittstellen');
    await expect(page.locator('#experience')).toContainText('Berufserfahrung');
    await expect(page.locator('#home')).toContainText('KI-Agenten');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.reload();
    await expect(page.getByRole('button', {name:'Deutsch'})).toHaveAttribute('aria-pressed','true');
    await page.getByRole('button', {name:'Lebenslauf öffnen'}).click();
    await expect(page.getByRole('dialog')).toContainText('Maschinenbau');
    await expect(page.getByRole('dialog')).toContainText('Bankensektor');
    await page.keyboard.press('Escape');
    await page.getByRole('button', {name:'English'}).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#home')).toContainText('AI agents');
  });
}
