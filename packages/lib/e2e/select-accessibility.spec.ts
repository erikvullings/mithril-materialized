import { expect, test } from '@playwright/test';
import path from 'node:path';

const dist = path.resolve(__dirname, '../dist');

for (const [css, appearance] of ['index.css', 'index.min.css', 'forms.css'].flatMap(css =>
  (['standard', 'outlined'] as const).map(appearance => [css, appearance] as const)
)) {
  for (const compact of [false, true]) {
    test(`dark disabled Select and focus: ${css}, ${appearance}, ${compact ? 'compact' : 'standard'}`, async ({ page }) => {
      await page.setContent('<!doctype html><html data-theme="dark"><head></head><body><main id="app"></main></body></html>');
      if (css === 'forms.css') await page.addStyleTag({ path: path.join(dist, 'core.css') });
      await page.addStyleTag({ path: path.join(dist, css) });
      await page.addStyleTag({ path: path.join(dist, 'presets/compact-minimal.css') });
      await page.addScriptTag({ path: require.resolve('mithril/mithril.js') });
      await page.addScriptTag({ path: path.join(dist, 'index.umd.js') });
      await page.evaluate(({ appearance, compact }) => {
        if (compact) document.documentElement.dataset.mmPreset = 'compact-minimal';
        const m = window.m;
        const { Select } = window['mithril-materialized'];
        const options = [{ id: 'one', label: 'Selected value' }];
        m.mount(document.getElementById('app')!, {
          view: () => [
            m('button#before', 'Before'),
            m(Select<string>, { id: 'enabled', className: '', label: 'Enabled', options, appearance }),
            m(Select<string>, { id: 'disabled', className: '', label: 'Disabled', options, appearance,
              disabled: true, defaultCheckedId: 'one' }),
          ],
        });
        m.redraw.sync();
      }, { appearance, compact });

      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(18, 18, 18)');
      const disabled = page.locator('#disabled');
      await expect(disabled).toBeDisabled();
      await expect(disabled).toHaveText('Selected value');
      const contrast = await disabled.evaluate((el: HTMLElement) => {
        const parse = (value: string) => {
          const parts = value.match(/[\d.]+/g)!.map(Number);
          return { rgb: parts.slice(0, 3), alpha: parts[3] ?? 1 };
        };
        const foreground = parse(getComputedStyle(el).color);
        const wrapper = parse(getComputedStyle(el.parentElement!).backgroundColor);
        const body = parse(getComputedStyle(document.body).backgroundColor);
        const background = wrapper.rgb.map((v, i) => v * wrapper.alpha + body.rgb[i] * (1 - wrapper.alpha));
        const text = foreground.rgb.map((v, i) => v * foreground.alpha + background[i] * (1 - foreground.alpha));
        const luminance = (rgb: number[]) => rgb.map(v => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        }).reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
        const [a, b] = [luminance(text), luminance(background)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      });
      expect(contrast).toBeGreaterThanOrEqual(3);

      const trigger = page.locator('#enabled');
      const wrapper = trigger.locator('..');
      await trigger.click();
      await expect(trigger).toHaveCSS('outline-style', 'none');
      await expect(wrapper).toHaveCSS('box-shadow', 'none');
      await page.locator('#before').click();
      await page.keyboard.press('Tab');
      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveCSS('outline-style', 'solid');
    });
 }
}
