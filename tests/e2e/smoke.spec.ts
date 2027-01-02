import { expect, test } from '@playwright/test';

import { projects } from '../../src/config/projects';

test('home page renders the hero and primary sections', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Jerome Wolff/);
  await expect(
    page.getByRole('heading', { level: 1, name: /I build the backends/i })
  ).toBeVisible();
  await expect(page.getByRole('link', { name: /See the work/i })).toBeVisible();

  for (const id of ['work', 'path', 'about', 'stack']) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

for (const { slug, title } of projects) {
  test(`case study ${slug} opens from the home page`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: `Read the case study: ${title}` }).click();

    await expect(page).toHaveURL(`/work/${slug}`);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await page.getByRole('link', { name: 'All work' }).click();
    await expect(page).toHaveURL('/#work');
  });
}

test('unknown pages return 404', async ({ page }) => {
  const response = await page.goto('/work/unknown');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Back to the start' })).toBeVisible();
});

test('the former sitemap address still works', async ({ request }) => {
  const response = await request.get('/sitemap-index.xml');

  expect(response.url()).toContain('/sitemap.xml');
  expect(await response.text()).toContain('/work/gommehd');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('the menu opens, closes and navigates', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Menu' });
    const menu = page.locator('#mobile-menu');

    await toggle.click();
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();

    await toggle.click();
    await menu.getByRole('link', { name: 'About' }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL('/#about');
  });

  test('pages do not scroll sideways', async ({ page }) => {
    for (const path of ['/', '/work/gommehd']) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    }
  });
});
