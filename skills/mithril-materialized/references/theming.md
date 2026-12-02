# Theming and density

Mithril Materialized has two independent presentation axes:

1. **Color theme**: light, dark, auto, or a custom name.
2. **Density preset**: default spacious styling or Compact Minimal.

Do not model Compact Minimal as a fourth color theme. It can be combined with every color theme.

## Color themes

Import the standard CSS once and initialize `ThemeManager` near application startup:

```typescript
import { ThemeManager } from 'mithril-materialized';
import 'mithril-materialized/index.css';

ThemeManager.initialize('auto');
```

Set a preference explicitly:

```typescript
ThemeManager.setTheme('dark');
ThemeManager.setTheme('light');
ThemeManager.setTheme('auto');
```

`auto` removes the explicit `data-theme` attribute and follows `prefers-color-scheme`. ThemeManager persists the preference to local storage by default. Call `ThemeManager.setUseLocalStorage(false)` before initialization when application state should own persistence.

Use `ThemeSwitcher` for light/dark/auto controls or `ThemeToggle` for a simple light/dark button.

### Named themes

Register named themes before initialization so a saved preference receives its overrides:

```typescript
ThemeManager.register('midnight', {
  base: 'dark',
  vars: { '--mm-primary-color': '#a5b4fc', '--mm-surface-color': '#18181b' },
});
ThemeManager.initialize('auto');
ThemeManager.setTheme('midnight');
```

The root receives `data-theme="midnight"`, the registered base's styles and `color-scheme`, and the supplied `--mm-*` properties as inline overrides. Switching themes restores the previous inline values. Re-registering an active name applies its new definition. `light`, `dark`, and `auto` are reserved names.

Registration is optional: `setTheme('brand')` still sets `data-theme="brand"` for application CSS. Unregistered names resolve to light for `getEffectiveTheme()` and `ThemeToggle`; define their CSS and native color scheme yourself. Named preferences persist like built-in preferences.

## Compact Minimal

Load the preset after the standard stylesheet, then apply it to the document root:

```typescript
import 'mithril-materialized/index.css';
import 'mithril-materialized/presets/compact-minimal.css';

document.documentElement.dataset.mmPreset = 'compact-minimal';
```

Remove the data attribute to restore the default density:

```typescript
delete document.documentElement.dataset.mmPreset;
```

The preset compacts typography, forms, controls, menus, navigation, collections, dialogs, tables, pickers, feedback, and display components. It retains larger interactive targets under coarse-pointer media queries.

Persist density separately from `ThemeManager`; ThemeManager owns color preference only.

## CSS custom properties

Override documented `--mm-*` custom properties at application scope:

```css
:root {
  --mm-primary-color: #4f46e5;
  --mm-primary-color-dark: #3730a3;
}

[data-theme='dark'] {
  --mm-surface-color: #18181b;
}
```

Prefer semantic tokens over targeting internal selectors. Scope product-specific variants beneath an application class or data attribute so defaults remain predictable. Component-specific properties such as `--mm-button-background`, `--mm-chip-text`, `--mm-chip-bg`, and `--mm-dropdown-hover` are optional hooks with fallbacks; define only the overrides needed. `--mm-button-background` and `--mm-chip-text` are unset by default so their fallback colors can follow scoped primary and secondary text colors. Not every style uses a token.

For Compact Minimal, set `--mm-density-unit` on the preset root to scale its spacing tokens, or override individual `--mm-space-*` properties.

## Modular CSS

Use `index.css` by default. For an intentionally curated bundle, import `core.css` plus the required modules:

- `forms.css`
- `components.css`
- `pickers.css`
- `advanced.css`
- `utilities.css`

The Compact Minimal preset is separate and must be imported explicitly. Verify all component categories used by the application are covered when replacing `index.css` with modular imports.

For smaller bundles, compose Sass in one compilation with the Node package importer:

```scss
@use 'pkg:mithril-materialized/sass/foundation.scss';
@use 'pkg:mithril-materialized/sass/components/_buttons.scss';
```

Run `sass --pkg-importer=node --style=compressed app.scss app.css` and add the partials required by the app. Sass emits shared dependencies once. `foundation.css` is also available as a standalone foundation, but contains no component styles or color utility classes; do not import it alongside the Sass foundation. Broad prebuilt modules may overlap, so measure the resulting bundle.

## Theme verification

Check:

- light, dark, and system-driven auto modes;
- Compact Minimal both enabled and disabled;
- readable focus, hover, disabled, selected, error, and destructive states;
- operating-system high contrast and reduced motion where relevant;
- fine and coarse pointers;
- right-to-left layout when the application supports it.
