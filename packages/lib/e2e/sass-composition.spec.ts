import { expect, test } from '@playwright/test';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { compileString, Logger, NodePackageImporter } from 'sass';

test('a curated Sass bundle styles components without bundling the full framework', async ({ page }) => {
  const css = compileString(`
    @use 'pkg:mithril-materialized/sass/foundation.scss';
    @use 'pkg:mithril-materialized/sass/components/_buttons.scss';
    @use 'pkg:mithril-materialized/sass/components/forms/_input-fields.scss';
    @use 'pkg:mithril-materialized/sass/components/forms/_checkboxes.scss';
  `, {
    importers: [new NodePackageImporter(path.resolve(__dirname, '../../example'))],
    style: 'compressed',
    logger: Logger.silent,
  }).css;
  expect(gzipSync(css, { level: 9 }).length).toBeLessThan(13_000);
  await page.setContent('<!doctype html><html><body><button class="btn">Button</button><label class="mm-checkbox"><input class="mm-checkbox__input" type="checkbox"><span class="mm-checkbox__box"></span><span class="mm-checkbox__label">Check</span></label></body></html>');
  await page.addStyleTag({ content: css });
  await expect(page.locator('.btn')).toHaveCSS('background-color', 'rgb(38, 166, 154)');
  await expect(page.locator('.mm-checkbox')).toHaveCSS('display', 'inline-grid');
  await page.getByLabel('Check').check();
  await expect(page.locator('.mm-checkbox__box')).toHaveCSS('background-color', 'rgb(38, 166, 154)');
});
