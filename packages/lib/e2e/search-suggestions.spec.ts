import { expect, test } from '@playwright/test';
import path from 'node:path';

test('suppression and restoration use browser properties and preserve original attributes', async ({ page }) => {
  await page.setContent('<!doctype html><html><body><input autocomplete="email" autocorrect="on" spellcheck="true"></body></html>');
  await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
  await page.addScriptTag({ path: path.resolve(__dirname, '../dist/index.umd.js') });
  const input = page.locator('input');
  await page.evaluate(() => {
    const lib = (window as unknown as { 'mithril-materialized': {
      setNativeSearchSuggestions: (input: HTMLInputElement, enabled: boolean) => void;
    } })['mithril-materialized'];
    const input = document.querySelector('input')!;
    lib.setNativeSearchSuggestions(input, false);
    lib.setNativeSearchSuggestions(input, false);
  });
  await expect(input).toHaveAttribute('autocorrect', 'off');
  expect(await input.evaluate((el: HTMLInputElement) => el.spellcheck)).toBe(false);
  expect(await input.evaluate((el: HTMLInputElement) =>
    'autocorrect' in el ? (el as HTMLInputElement & { autocorrect: boolean }).autocorrect : false
  )).toBe(false);

  await page.evaluate(() => {
    const lib = (window as unknown as { 'mithril-materialized': {
      setNativeSearchSuggestions: (input: HTMLInputElement, enabled: boolean) => void;
    } })['mithril-materialized'];
    lib.setNativeSearchSuggestions(document.querySelector('input')!, true);
  });
  await expect(input).toHaveAttribute('autocomplete', 'email');
  await expect(input).toHaveAttribute('autocorrect', 'on');
  expect(await input.evaluate((el: HTMLInputElement) => el.spellcheck)).toBe(true);
  expect(await input.evaluate((el: HTMLInputElement) =>
    'autocorrect' in el ? (el as HTMLInputElement & { autocorrect: boolean }).autocorrect : true
  )).toBe(true);
});
