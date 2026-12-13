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
      if (viewport.width < 768) await page.getByRole('button', { name: 'Menu' }).click();
      await expect(nav.getByRole('button', { name: 'Blogs' })).toBeDisabled({ timeout: 1500 });
      await expect(page.locator('#projects, #blogs, a[href="#projects"]')).toHaveCount(0);
      await nav.getByRole('link', { name: 'Experience' }).click();
      await expect(page).toHaveURL(/#experience$/);
      await expect(page.locator('#experience')).toContainText('Accenture');
      if (viewport.width < 768) await page.getByRole('button', { name: 'Menu' }).click();
      await nav.getByRole('link', { name: 'Contact' }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.getByRole('link', { name: /Email me/ })).toHaveAttribute('href', /^mailto:/);
      await expect(page.locator('#contact').getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/tajinder-singh-dhaliwal-447937b6/');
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
test('SAP stack and printable CV are accessible without exposing private notes', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('#home')).toContainText('SAPUI5');
  await page.getByRole('button', {name:'Open CV'}).click();
  const cv = page.getByRole('dialog');
  await expect(cv).toContainText('TU Darmstadt');
  await expect(cv).not.toContainText(/Vogelsang|Notizen/);
  await page.keyboard.press('Escape');
  await expect(cv).not.toBeVisible();
});
test('LinkedIn links and bilingual certification history', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0, {timeout: 1500});
  await expect(page.locator('a[href="https://www.linkedin.com/in/tajinder-singh-dhaliwal-447937b6/"]')).toHaveCount(2);
  const list = page.locator('#certifications li');
  await expect(list).toHaveCount(8);
  await expect(list.first()).toContainText('October 2027');
  await expect(list.last()).toContainText('Universität Duisburg-Essen');
  await page.getByRole('button', {name:'Deutsch'}).click();
  await expect(page.locator('#certifications h2')).toHaveText('Zertifizierungen');
  await expect(list.first()).toContainText('Oktober 2027');
});
