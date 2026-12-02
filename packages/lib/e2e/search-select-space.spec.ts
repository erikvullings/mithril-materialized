import { expect, test } from '@playwright/test';
import path from 'node:path';

const dist = path.resolve(__dirname, '../dist');

for (const multiple of [false, true]) {
  test(`spaces remain searchable and creatable in ${multiple ? 'multiple' : 'single'} mode`, async ({ page }) => {
    await page.setContent('<!doctype html><html><head></head><body><main id="app"></main></body></html>');
    await page.addStyleTag({ path: path.join(dist, 'index.css') });
    await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
    await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
    await page.evaluate((multiple) => {
      const m = window.m;
      const { SearchSelect } = window['mithril-materialized'];
      let selected: string[] = [];
      let created = '';
      m.mount(document.getElementById('app')!, {
        view: () => [
          m(SearchSelect<string>, {
            label: 'Scenario', className: '', multiple,
            options: [
              { id: 'surge', label: 'Storm surge' },
              { id: 'warning', label: 'Storm warning' },
            ],
            onchange: (ids: string[]) => { selected = ids; },
            oncreateNewOption: (term: string) => {
              created = term;
              return { id: term, label: term };
            },
          }),
          m('output#selected', JSON.stringify(selected)),
          m('output#created', created),
        ],
      });
      m.redraw.sync();
    }, multiple);

    await page.locator('.chips-container').click();
    let input = page.locator('.search-select-input');
    await input.pressSequentially('Storm ');
    await expect(input).toHaveValue('Storm ');
    await expect(page.locator('#selected')).toHaveText('[]');
    await expect(page.locator('#created')).toHaveText('');
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(page.locator('[role="option"].active')).toHaveText('Storm surge');
    await input.press('ArrowDown');
    await expect(page.locator('[role="option"].active')).toHaveText('Storm warning');
    await input.press('ArrowUp');
    await expect(page.locator('[role="option"].active')).toHaveText('Storm surge');
    await input.pressSequentially('surge');
    await expect(input).toHaveValue('Storm surge');
    await input.press('Enter');
    await expect(page.locator('#selected')).toHaveText('["surge"]');

    if (!(await input.isVisible())) await page.locator('.chips-container').click();
    input = page.locator('.search-select-input');
    await input.fill('');
    await input.pressSequentially('Coastal flood');
    await expect(input).toHaveValue('Coastal flood');
    await expect(page.locator('#created')).toHaveText('');
    await expect(page.getByText('+ "Coastal flood"', { exact: true })).toBeVisible();
    await input.press('Enter');
    await expect(page.locator('#created')).toHaveText('Coastal flood');
  });
}
