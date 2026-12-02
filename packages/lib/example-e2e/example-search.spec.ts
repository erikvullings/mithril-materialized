import { expect, test } from '@playwright/test';

test('checkbox search navigates to the checkbox examples', async ({ page }) => {
  await page.goto('/#!/home');
  const search = page.getByPlaceholder('Search components');

  for (const query of ['checkbox', 'InputCheckbox']) {
    await search.fill(query);
    await expect(page.locator('.mm-search-result-title', { hasText: 'Checkbox (InputCheckbox)' })).toBeVisible();
  }

  await page.locator('.mm-search-result', { hasText: 'Checkbox (InputCheckbox)' }).click();
  await expect(page).toHaveURL(/#!\/selections$/);
  const heading = page.locator('#options');
  await expect(heading).toBeVisible();
  await expect.poll(() => heading.evaluate((el) => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(80);
  await expect(page.getByRole('checkbox', { name: 'Select notifications' })).toBeVisible();
});
