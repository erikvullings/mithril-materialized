import { expect, test } from '@playwright/test';
import path from 'node:path';

test('Collapsible supports keyboard and pointer disclosure in both modes', async ({ page }) => {
  const dist = path.resolve(__dirname, '../dist');
  await page.setContent('<!doctype html><html><body><main id="app"></main></body></html>');
  await page.addStyleTag({ path: path.join(dist, 'index.css') });
  await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
  await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
  await page.evaluate(() => {
    const m = window.m;
    const { Collapsible } = window['mithril-materialized'];
    const items = [
      { header: 'First', body: 'First body', active: true },
      { header: 'Second', body: 'Second body' },
    ];
    m.mount(document.getElementById('app')!, {
      view: () => [
        m(Collapsible, { id: 'accordion', items }),
        m(Collapsible, { id: 'expandable', items, accordion: false }),
      ],
    });
  });

  const accordion = page.locator('#accordion');
  const first = accordion.locator('summary').nth(0);
  const second = accordion.locator('summary').nth(1);
  await expect(accordion.locator('details').nth(0)).toHaveAttribute('open', '');
  await expect(accordion.getByText('First body')).toBeVisible();
  await expect(accordion.getByText('Second body')).toBeHidden();

  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  await expect(first).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(accordion.getByText('First body')).toBeHidden();
  await expect(accordion.getByText('Second body')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(accordion.getByText('Second body')).toBeHidden();
  await first.click();
  await expect(accordion.getByText('First body')).toBeVisible();

  const expandable = page.locator('#expandable');
  await expandable.locator('summary').nth(1).click();
  await expect(expandable.getByText('First body')).toBeVisible();
  await expect(expandable.getByText('Second body')).toBeVisible();
});
