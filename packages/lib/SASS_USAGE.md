# Sass usage

The JavaScript package does not import CSS. For the complete stylesheet, import
`mithril-materialized/index.css`; `index.min.css` is also available.

For a smaller bundle, compile the foundation and only the component partials
your application needs in one Sass entry point:

```scss
@use 'pkg:mithril-materialized/sass/foundation.scss';
@use 'pkg:mithril-materialized/sass/components/_buttons.scss';
@use 'pkg:mithril-materialized/sass/components/forms/_input-fields.scss';
@use 'pkg:mithril-materialized/sass/components/forms/_checkboxes.scss';
```

Use Dart Sass with its Node package importer, for example:

```sh
sass --pkg-importer=node --style=compressed app.scss app.css
```

Configure the equivalent `NodePackageImporter` when using the Sass JavaScript
API. Sass `@use` emits shared dependencies once per compilation. Add other
partials from `sass/components/` for the components and utilities in use; the
foundation does not provide component styling, icon styles, or color utility
classes. Verify your actual screens after selecting partials.

`mithril-materialized/foundation.css` is a prebuilt foundation for applications
that supply their own component styles. Do not also import the Sass foundation
in the same bundle. Existing prebuilt `core.css`, `forms.css`, `components.css`,
`pickers.css`, `advanced.css`, and `utilities.css` remain available, but may
contain overlapping dependencies when combined.

Override `--mm-*` custom properties after the library stylesheet, at the root
or an appropriate component scope. Component-specific hooks can be left unset
to use their fallbacks. For example, `--mm-button-background` falls back to the
local `--mm-primary-color`, and `--mm-chip-text` to `--mm-text-secondary`.
