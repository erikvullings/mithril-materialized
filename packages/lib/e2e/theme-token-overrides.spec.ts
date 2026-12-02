import { expect, test } from '@playwright/test';
import path from 'node:path';

const dist = path.resolve(__dirname, '../dist');

for (const theme of ['light', 'dark', 'auto'] as const) {
  test(`button, chip, and dropdown colors can be overridden in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setContent('<!doctype html><html><body><button class="btn">Button</button><span class="chip">Chip</span><ul class="dropdown-content" style="display:block;position:static;opacity:1"><li>Option</li></ul></body></html>');
    await page.addStyleTag({ path: path.join(dist, 'index.css') });
    await page.evaluate((theme) => {
      const root = document.documentElement;
      if (theme !== 'auto') root.dataset.theme = theme;
      root.style.setProperty('--mm-button-background', 'rgb(1, 2, 3)');
      root.style.setProperty('--mm-chip-bg', 'rgb(4, 5, 6)');
      root.style.setProperty('--mm-chip-text', 'rgb(7, 8, 9)');
      root.style.setProperty('--mm-dropdown-hover', 'rgb(10, 11, 12)');
    }, theme);
    await expect(page.locator('.btn')).toHaveCSS('background-color', 'rgb(1, 2, 3)');
    await expect(page.locator('.chip')).toHaveCSS('background-color', 'rgb(4, 5, 6)');
    await expect(page.locator('.chip')).toHaveCSS('color', 'rgb(7, 8, 9)');
    const option = page.locator('.dropdown-content li');
    await option.hover();
    await expect(option).toHaveCSS('background-color', 'rgb(10, 11, 12)');
  });
}

test('scoped primary and text colors remain effective without component-specific overrides', async ({ page }) => {
  await page.setContent('<!doctype html><html><body><div class="scope" style="--mm-primary-color:rgb(20,30,40);--mm-text-secondary:rgb(50,60,70)"><button class="btn">Button</button><span class="chip">Chip</span></div></body></html>');
  await page.addStyleTag({ path: path.join(dist, 'index.css') });
  await expect(page.locator('.btn')).toHaveCSS('background-color', 'rgb(20, 30, 40)');
  await expect(page.locator('.chip')).toHaveCSS('color', 'rgb(50, 60, 70)');
});

test('Compact Minimal spacing follows the density unit', async ({ page }) => {
  await page.setContent('<!doctype html><html data-mm-preset="compact-minimal"><body><div class="row">Row</div></body></html>');
  await page.addStyleTag({ path: path.join(dist, 'index.css') });
  await page.addStyleTag({ path: path.join(dist, 'presets/compact-minimal.css') });
  const row = page.locator('.row');
  await expect(row).toHaveCSS('margin-bottom', '8px');
  await page.evaluate(() => document.documentElement.style.setProperty('--mm-density-unit', '6px'));
  await expect(row).toHaveCSS('margin-bottom', '12px');
});
