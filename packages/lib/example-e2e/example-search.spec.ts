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

test('component search suppresses browser text suggestions', async ({ page }) => {
  await page.goto('/#!/home');
  const search = page.getByPlaceholder('Search components');
  await search.fill('colla');
  await expect(page.locator('.mm-search-result', { hasText: 'Collapsible' })).toBeVisible();
  await expect(search).toHaveAttribute('autocomplete', 'off');
  await expect(search).toHaveAttribute('autocorrect', 'off');
  await expect(search).toHaveAttribute('autocapitalize', 'none');
  await expect(search).toHaveAttribute('spellcheck', 'false');
  await expect.poll(() => search.evaluate((el: HTMLInputElement) => el.spellcheck)).toBe(false);
  expect(await search.evaluate((el: HTMLInputElement) =>
    'autocorrect' in el ? (el as HTMLInputElement & { autocorrect: boolean }).autocorrect : false
  )).toBe(false);
});

test('component search navigates results by keyboard', async ({ page }) => {
  await page.goto('/#!/home');
  const search = page.getByPlaceholder('Search components');
  await search.fill('colla');
  await expect(page.locator('.mm-search-result', { hasText: 'Collapsible' })).toBeVisible();
  await search.press('ArrowDown');
  await expect(search).toHaveAttribute('aria-activedescendant', 'mm-component-search-result-0');
  await expect(page.getByRole('option', { name: 'Collapsible Collections' })).toHaveAttribute('aria-selected', 'true');
  await search.press('Enter');
  await expect(page).toHaveURL(/#!\/collections$/);
  const heading = page.locator('#collapsible');
  await expect(heading).toBeVisible();
  await expect.poll(() => heading.evaluate((el) => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(80);
});

test('component search moves between results and closes with Escape', async ({ page }) => {
  await page.goto('/#!/home');
  const search = page.getByPlaceholder('Search components');
  await search.fill('colle');
  await search.press('ArrowDown');
  await search.press('ArrowDown');
  await expect(page.getByRole('option', { name: 'Collection Collections', exact: true })).toHaveAttribute('aria-selected', 'true');
  await search.press('ArrowUp');
  await expect(page.getByRole('option', { name: 'Collections Components', exact: true })).toHaveAttribute('aria-selected', 'true');
  await search.press('Escape');
  await expect(search).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(search).toBeFocused();
  await search.press('ArrowDown');
  await search.press('ArrowDown');
  await search.press('Enter');
  await expect(page).toHaveURL(/#!\/collections$/);
  await expect(search).toHaveValue('');
});
