import { expect, test } from '@playwright/test';
import path from 'node:path';

const dist = path.resolve(__dirname, '../dist');

for (const css of ['index.css', 'index.min.css', 'forms.css']) {
  for (const compact of [false, true]) {
    for (const theme of ['light', 'dark']) {
      test(`checkbox ${css}, ${compact ? 'compact' : 'standard'}, ${theme}`, async ({ page }, testInfo) => {
        await page.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main id="app"></main></body></html>');
        if (css === 'forms.css') await page.addStyleTag({ path: path.join(dist, 'core.css') });
        await page.addStyleTag({ path: path.join(dist, css) });
        await page.addStyleTag({ path: path.join(dist, 'presets/compact-minimal.css') });
        await page.addStyleTag({ content: 'body { padding: 24px; } #app { max-width: 260px; }' });
        await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
        await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
        await page.evaluate(({ compact, theme }) => {
          document.documentElement.dataset.theme = theme;
          if (compact) document.documentElement.dataset.mmPreset = 'compact-minimal';
          const m = window.m;
          const { InputCheckbox } = window['mithril-materialized'];
          let checked = false;
          let mixed = false;
          m.mount(document.getElementById('app')!, {
            view: () => [
              m(InputCheckbox, {
                inputId: 'control', className: '', checked, mixed,
                label: m('strong', 'A long rich label that wraps across multiple lines without shifting the box'),
                onchange: (value: boolean) => { checked = value; mixed = false; },
              }),
              m('button', { onclick: () => { mixed = true; } }, 'Set mixed'),
              m(InputCheckbox, {
                className: 'local-compact', compact: true, label: 'Local compact',
                style: { '--mm-checkbox-size': '16px' },
              }),
              m(InputCheckbox, { className: '', 'aria-label': 'No visible label' }),
              m(InputCheckbox, { className: '', checked: true, disabled: true, label: 'Disabled checked' }),
              m(InputCheckbox, { className: 'static-mixed', mixed: true, 'aria-label': 'Controlled mixed' }),
              m('label', [m('input#native', { type: 'checkbox' }), m('span', 'Native input')]),
            ],
          });
          m.redraw.sync();
        }, { compact, theme });
        await expect(page.locator('body')).toHaveCSS('background-color', theme === 'dark'
          ? 'rgb(18, 18, 18)' : 'rgb(255, 255, 255)');
        await expect(page.locator('.local-compact .mm-checkbox__box')).toHaveCSS('width', '16px');

        const input = page.locator('#control');
        const box = page.locator('label[for="control"] .mm-checkbox__box');
        const label = page.locator('label[for="control"] .mm-checkbox__label');
        const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
        const size = compact ? 14 : 18;
        const rect = await box.boundingBox();
        expect(rect!.width).toBeCloseTo(size, 2);
        expect(rect!.height).toBeCloseTo(size, 2);
        const labelRect = await label.boundingBox();
        expect(labelRect!.height).toBeGreaterThan(size);
        expect(labelRect!.x).toBeGreaterThan(rect!.x + size);
        expect(labelRect!.y + labelRect!.height / 2 - (rect!.y + rect!.height / 2)).toBeCloseTo(-1, 1);
        await expect(box).toHaveCSS('transition-property', 'border-color, background-color, color');
        await expect(input).toHaveCSS('position', 'static');
              await input.focus();
        await expect(box).toHaveCSS('border-top-style', 'dashed');
        await input.press('Space');
        await expect(input).toBeChecked();
        expect(await box.boundingBox()).toEqual(rect);
        expect(await box.evaluate(el => getComputedStyle(el, '::after').visibility)).toBe('visible');

        await page.getByRole('button', { name: 'Set mixed' }).click();
        await expect(input).toHaveJSProperty('indeterminate', true);
        await expect(input).toHaveAttribute('aria-checked', 'mixed');
        expect(await box.boundingBox()).toEqual(rect);
        if (css === 'index.css') await page.screenshot({ path: testInfo.outputPath('checkbox.png') });
        await input.focus();
        await input.press('Space');
        await expect(input).toBeChecked();
        await expect(input).toHaveJSProperty('indeterminate', false);
        await input.press('Space');
        await expect(input).not.toBeChecked();
        expect(await box.boundingBox()).toEqual(rect);

        await page.locator('.static-mixed label').click();
        await expect(page.locator('.static-mixed input')).toHaveJSProperty('indeterminate', true);
        await expect(page.locator('.static-mixed input')).toHaveJSProperty('checked', false);
        const native = page.locator('#native');
        await expect(native).toHaveCSS('opacity', '1');
        await expect(native).toHaveCSS('position', 'static');
        await native.check();
        await expect(native).toBeChecked();
        await expect(page.getByRole('checkbox', { name: 'No visible label' })).toBeVisible();
        for (const row of await page.locator('.mm-checkbox').all()) {
          if (coarse) expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        }

        await page.locator('label[for="control"]').evaluate(el => {
          (el as HTMLElement).style.setProperty('--mm-checkbox-size', '22px');
          (el as HTMLElement).style.setProperty('--mm-checkbox-row-height', '48px');
          el.setAttribute('dir', 'rtl');
        });
        await expect(box).toHaveCSS('width', '22px');
        await expect(box).toHaveCSS('height', '22px');
        expect((await page.locator('label[for="control"]').boundingBox())!.height).toBeGreaterThanOrEqual(48);
        expect((await box.boundingBox())!.x).toBeGreaterThan((await label.boundingBox())!.x);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

        await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
        await expect(box).toHaveCSS('transition-property', 'none');
        await input.check();
        await expect(input).toBeChecked();
      });
    }
  }
}

test('checkbox feedback and native form semantics', async ({ page }) => {
  await page.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main id="app"></main></body></html>');
  await page.addStyleTag({ path: path.join(dist, 'index.css') });
  await page.addStyleTag({ content: 'body { padding: 24px; }' });
  await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
  await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
  await page.evaluate(() => {
    const m = window.m;
    const { InputCheckbox, Options } = window['mithril-materialized'];
    m.mount(document.getElementById('app')!, {
      view: () => m('form', [
        m(InputCheckbox, { inputId: 'required', name: 'terms', label: 'Accept terms', required: true,
          description: 'Read the terms.', error: 'Please accept the terms.' }),
        m(InputCheckbox, { label: 'Disabled', disabled: true }),
        m(Options, { id: 'choices', label: 'Preferences', description: 'Choose preferences.',
          options: [{ id: 'news', label: 'News' }] }),
      ]),
    });
    m.redraw.sync();
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const input = page.locator('#required');
  const label = page.locator('label[for="required"]');
  const box = label.locator('.mm-checkbox__box');
  const layer = () => box.evaluate(el => getComputedStyle(el, '::before').content);
  const geometry = await box.boundingBox();
  expect(await input.evaluate((el: HTMLInputElement) => el.checkValidity())).toBe(false);
  await expect(input).toHaveAttribute('aria-describedby', 'required-description required-error');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  const description = await page.locator('#required-description .helper-text').boundingBox();
  const error = await page.locator('#required-error').boundingBox();
  expect(error!.y).toBeGreaterThanOrEqual(description!.y + description!.height);
  const group = page.getByRole('group', { name: 'Preferences' });
  await expect(group).toHaveAttribute('aria-describedby', 'choices-description');
  expect(await page.locator('form').count()).toBe(1);
  expect(await group.locator('input').evaluate((el: HTMLInputElement) => el.form !== null)).toBe(true);

  if (await page.evaluate(() => matchMedia('(hover: hover)').matches)) {
    const idle = await layer();
    await label.hover();
    const hover = await layer();
    expect(hover).toBe(idle);
    await page.mouse.down();
    expect(await layer()).toBe(hover);
    await page.mouse.up();
    expect(await box.boundingBox()).toEqual(geometry);
    const disabled = page.getByText('Disabled', { exact: true }).locator('..');
    await disabled.hover();
    expect(await disabled.locator('.mm-checkbox__box').evaluate(el => getComputedStyle(el, '::before').content)).toBe(idle);
  }
  await input.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(box).toHaveCSS('border-top-style', 'dashed');
  await page.emulateMedia({ forcedColors: 'active' });
  expect(await layer()).toBe('none');
});

test('built-in checkbox consumers retain scoped styling and interaction', async ({ page }, testInfo) => {
  await page.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main id="app"></main></body></html>');
  await page.addStyleTag({ path: path.join(dist, 'index.css') });
  await page.addStyleTag({ path: path.join(dist, 'presets/compact-minimal.css') });
  await page.addStyleTag({ content: 'body { padding: 24px; } #app { max-width: 500px; } section { margin-block: 20px; }' });
  await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
  await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
  await page.evaluate(() => {
    document.documentElement.dataset.mmPreset = 'compact-minimal';
    const m = window.m;
    const { Options, DataTable, Select, SearchSelect, Switch } = window['mithril-materialized'];
    const options = [
      { id: 'one', label: 'One' },
      { id: 'two', label: 'Two', group: 'Other' },
    ];
    let selectedKeys = ['one'];
    let optionSelection: string[] = [];
    let switched = false;
    m.mount(document.getElementById('app')!, {
      view: () => [
        m('section#options', m(Options, { className: '', checkboxClass: '', options, checkedId: optionSelection,
          onchange: (ids: string[]) => { optionSelection = ids; } })),
        m('section#table', m(DataTable, {
          data: options,
          columns: [{ key: 'label', title: 'Label', field: 'label' }],
          selection: {
            mode: 'multiple', selectedKeys,
            getRowKey: (row: { id: string }) => row.id,
            onSelectionChange: (keys: string[]) => { selectedKeys = keys; },
          },
        })),
        m('section#select', m(Select, { className: '', id: 'consumer-select', multiple: true, options })),
        m('section#search', m(SearchSelect, { className: '', options })),
        m('section#switch', m(Switch, {
          className: '', checked: switched, onchange: (value: boolean) => { switched = value; },
        })),
      ],
    });
    m.redraw.sync();
  });
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  const expectBoxes = async (selector: string) => {
    const boxes = page.locator(`:is(${selector}) .mm-checkbox__box`);
    await expect(boxes.first()).toBeVisible();
    for (const box of await boxes.all()) {
      await expect(box).toBeVisible();
      await expect(box).toHaveCSS('width', '14px');
      await expect(box).toHaveCSS('height', '14px');
      const row = box.locator('..');
      if (coarse) expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  };
  await expectBoxes('#options, #table');
  await page.locator('#options .mm-checkbox__label').first().click();
  await expect(page.locator('#options input').first()).toBeChecked();
  await expect(page.locator('#table thead input')).toHaveJSProperty('indeterminate', true);
  await page.locator('#table thead label').click();
  await expect(page.locator('#table thead input')).toBeChecked();
  await expect(page.locator('#table thead input')).toHaveJSProperty('indeterminate', false);
  await page.locator('#consumer-select').click();
  await expectBoxes('#consumer-select-dropdown');
  await page.locator('#consumer-select-dropdown .mm-checkbox__label').first().click();
  await expect(page.locator('#consumer-select')).toHaveText('One');
  await page.locator('#consumer-select').press('Escape');
  await page.locator('#search .chips-container').click();
  await expectBoxes('.search-select-option-label');
  const searchRow = page.locator('.search-select-option-label').first();
  await expect(searchRow).toHaveCSS('min-height', coarse ? '44px' : '32px');
  await page.evaluate(() => { delete document.documentElement.dataset.mmPreset; });
  await expect(searchRow).toHaveCSS('min-height', '50px');
  await page.evaluate(() => { document.documentElement.dataset.mmPreset = 'compact-minimal'; });
  await page.locator('.search-select-option-label .mm-checkbox__label').first().click();
  await expect(page.locator('#search .chip')).toHaveText('One');
  await page.locator('#search .chips-container').press('Escape');
  await page.locator('#switch .lever').click();
  await expect(page.locator('#switch input')).toBeChecked();
  await page.screenshot({ path: testInfo.outputPath('consumers.png') });
});
