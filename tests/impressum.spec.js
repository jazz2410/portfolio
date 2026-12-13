import { test, expect } from '@playwright/test';

test('footer links to a bilingual, directly addressable Impressum', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/');
  const notice = page.locator('#impressum');
  await expect(notice).toBeHidden();
  await page.locator('footer').getByRole('link', {name:'Impressum'}).click({timeout:2000});
  await expect(notice).toBeVisible();
  for (const text of ['Tajinder Dhaliwal', 'Vogelsangstr. 23', '63457 Hanau', 'Germany']) {
    await expect(notice).toContainText(text);
  }
  await page.reload();
  await expect(notice).toBeVisible();
  await page.getByRole('button', {name:'Deutsch'}).click();
  await expect(notice).toContainText('Deutschland');
  await expect(notice.locator('a[href^="mailto:"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await notice.getByRole('link', {name:'Schließen'}).click();
  await expect(notice).toBeHidden();
});
