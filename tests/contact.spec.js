import { test, expect } from '@playwright/test';

for (const width of [320, 1366]) {
  test(`contact form is bilingual and cannot send at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/#contact');
    const form = page.getByRole('form', { name: 'Contact' });
    await expect(form).toBeVisible({ timeout: 1500 });
    const requests = [];
    page.on('request', request => requests.push(request.url()));
    await form.getByLabel('Name').fill('Alex');
    await form.getByLabel('Email').fill('alex@example.com');
    await form.getByLabel('Message').fill('Hello');
    await expect(form.getByRole('button', { name: 'Send message' })).toBeDisabled();
    await form.getByLabel('Email').press('Enter');
    await page.getByRole('button', { name: 'Deutsch' }).click();
    const german = page.getByRole('form', { name: 'Kontakt' });
    await expect(german.getByLabel('Nachricht')).toHaveValue('Hello');
    await expect(german.getByRole('button', { name: 'Nachricht senden' })).toBeDisabled();
    await expect(german).toContainText('noch nicht aktiv');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(requests).toEqual([]);
  });
}
