import { expect, test } from '@playwright/test';

test('sidenav submenu selections update the navigation example', async ({ page }) => {
  await page.goto('/#!/navigation');
  const sidenav = page.locator('#enhanced-sidenav');
  await sidenav.getByText('Filters', { exact: true }).click();
  const active = sidenav.locator('.sidenav-subitem', { hasText: 'Show Active' });
  const archived = sidenav.locator('.sidenav-subitem', { hasText: 'Show Archived' });
  await expect(active).toHaveClass(/selected/);
  await archived.click();
  await expect(archived).toHaveClass(/selected/);
  await active.click();
  await expect(active).not.toHaveClass(/selected/);

  await sidenav.getByText('View Mode', { exact: true }).click();
  const grid = sidenav.locator('.sidenav-subitem', { hasText: 'Grid View' });
  const list = sidenav.locator('.sidenav-subitem', { hasText: 'List View' });
  await expect(grid).toHaveClass(/selected/);
  await list.click();
  await expect(list).toHaveClass(/selected/);
  await expect(grid).not.toHaveClass(/selected/);
});
