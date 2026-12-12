import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test('experience and CV show the approved bullets for each employer', async ({ page }) => {
  await page.goto('/');
  const profiles = ['insignion', 'hrmny', 'accenture'].map(name => {
    const lines = readFileSync(`${name}.md`, 'utf8').split(/\r?\n/);
    return {
      company: lines[0].slice(2),
      bullets: lines.filter(line => line.startsWith('- ')).map(line => line.slice(2))
    };
  });
  for (const section of ['#experience', 'dialog']) {
    if (section === 'dialog') await page.getByRole('button', { name: 'Open CV' }).click();
    for (const { company, bullets } of profiles) {
      const job = page.locator(section).getByRole('article').filter({ hasText: company });
      await expect(job.locator('.details li')).toHaveText(bullets, { timeout: 1500 });
    }
  }
});
test('career entries show individual SAP module tags on the page and CV', async ({ page }) => {
  await page.goto('/');
  for (const section of ['#experience', 'dialog']) {
    if (section === 'dialog') await page.getByRole('button', { name: 'Open CV' }).click();
    for (const [company, modules] of Object.entries({
      INSIGNION: ['SAP HCM'], HRMNY: ['SAP HCM'],
      Accenture: ['SAP SD', 'SAP MM', 'SAP PM', 'SAP CS']
    })) {
      const tags = page.locator(section).getByRole('article').filter({ hasText: company }).locator('.tag');
      await expect(tags).toContainText(modules, { timeout: 1500 });
    }
  }
});
