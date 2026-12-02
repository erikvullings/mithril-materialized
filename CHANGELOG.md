# [5.1.0](https://github.com/erikvullings/mithril-materialized/compare/v5.0.3...v5.1.0) (2026-12-02)


### Bug Fixes

* **collapsible:** use accessible disclosure controls ([cf0c2ba](https://github.com/erikvullings/mithril-materialized/commit/cf0c2babe5e8eb88b8e91230f9a20ccdb4a19dce))
* **example:** improve search and navigation ([9ebbe76](https://github.com/erikvullings/mithril-materialized/commit/9ebbe76a38f313d2442e8cb9dfa2f830547bcd0f))
* **select:** preserve spaces and improve disabled styling ([6eae856](https://github.com/erikvullings/mithril-materialized/commit/6eae85612cb108cd7e3939bf6abc054d6227a3a3))


### Features

* add named themes and modernize checkboxes ([e4b800f](https://github.com/erikvullings/mithril-materialized/commit/e4b800f74039bc83ab07f295a140e37e160e4710))
* add reusable search and lean CSS foundation ([6c0babb](https://github.com/erikvullings/mithril-materialized/commit/6c0babb8d61eeb28011eb814fa28bff1bb48e6c0))
* modernize checkbox styling and accessibility ([d8c244b](https://github.com/erikvullings/mithril-materialized/commit/d8c244bee3026421f7b705bb41430c96e183eda6))

## [5.0.3](https://github.com/erikvullings/mithril-materialized/compare/v5.0.2...v5.0.3) (2026-10-30)


### Bug Fixes

* **forms:** align standard single-line control heights ([abb2952](https://github.com/erikvullings/mithril-materialized/commit/abb29524ee7620455c0128716764cc3b4f713b64))
* **styles:** restore modular themes and compact outlined sizing ([4d3a002](https://github.com/erikvullings/mithril-materialized/commit/4d3a002ab92335453dca297fc70349b8e068d824))

## [5.0.2](https://github.com/erikvullings/mithril-materialized/compare/v5.0.1...v5.0.2) (2026-10-24)


### Bug Fixes

* **portal:** redraw after interactions in portal-rendered content ([#60](https://github.com/erikvullings/mithril-materialized/issues/60)) ([e91d063](https://github.com/erikvullings/mithril-materialized/commit/e91d063dfa4ec2d8ebdccf11cc315b954e15dd3d))

## [5.0.1](https://github.com/erikvullings/mithril-materialized/compare/v5.0.0...v5.0.1) (2026-10-23)


### Bug Fixes

* **search-select:** highlight first enabled match while typing ([caa6898](https://github.com/erikvullings/mithril-materialized/commit/caa689812b88a6eb96f1bbcf18b341bd5b739c1a))
* **search-select:** select first match on Enter without a highlighted option ([398d0d1](https://github.com/erikvullings/mithril-materialized/commit/398d0d15aef228527362d327f8bbdf7ea79e003e))

# [5.0.0](https://github.com/erikvullings/mithril-materialized/compare/v4.1.4...v5.0.0) (2026-10-23)


* feat(search-select)!: add grouped single-select and semantic triggers ([42bd80b](https://github.com/erikvullings/mithril-materialized/commit/42bd80b5f0424c63b22b8e4011ad0409523cd472))


### BREAKING CHANGES

* Select-like triggers now use buttons instead of readonly text inputs. Update consumer CSS selectors that target input.select-dropdown.

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>

## [4.1.4](https://github.com/erikvullings/mithril-materialized/compare/v4.1.3...v4.1.4) (2026-10-15)


### Bug Fixes

* **toggle-button:** keep icon gap stable during waves ripple ([#57](https://github.com/erikvullings/mithril-materialized/issues/57)) ([ae69e18](https://github.com/erikvullings/mithril-materialized/commit/ae69e181eb783b7af8c9bbea0d9371f3f0407f69))

## [4.1.3](https://github.com/erikvullings/mithril-materialized/compare/v4.1.2...v4.1.3) (2026-10-15)


### Bug Fixes

* **select:** close open selects when another select or dropdown is clicked ([#56](https://github.com/erikvullings/mithril-materialized/issues/56)) ([e8ee79a](https://github.com/erikvullings/mithril-materialized/commit/e8ee79a41357e83764acb20fc3bc7133c99b3163))

## [4.1.2](https://github.com/erikvullings/mithril-materialized/compare/v4.1.1...v4.1.2) (2026-10-14)


### Bug Fixes

* **components:** stop forwarding Mithril key attrs to inner elements ([#55](https://github.com/erikvullings/mithril-materialized/issues/55)) ([4043350](https://github.com/erikvullings/mithril-materialized/commit/4043350b03dd827b4b352d4202a091fc378978b1))

## [4.1.1](https://github.com/erikvullings/mithril-materialized/compare/v4.1.0...v4.1.1) (2026-10-14)


### Bug Fixes

* **a11y:** name Select controls and render built-in icons as SVG ([2a259e5](https://github.com/erikvullings/mithril-materialized/commit/2a259e5356f5a4f959b47384ba3629187ebe3768))

# [4.1.0](https://github.com/erikvullings/mithril-materialized/compare/v4.0.0...v4.1.0) (2026-10-07)


### Features

* **search-select:** add image previews ([90e2fd1](https://github.com/erikvullings/mithril-materialized/commit/90e2fd18b947f10011628da787a8cfc5050373ba))

# [4.0.0](https://github.com/erikvullings/mithril-materialized/compare/v3.21.0...v4.0.0) (2026-09-10)


* feat(styles)!: finalize compact minimal design system ([9826c2a](https://github.com/erikvullings/mithril-materialized/commit/9826c2abf2842e78e6f42736558a8c6a86bcaf78))
* feat(ui)!: align compact forms and grid defaults ([c8b854a](https://github.com/erikvullings/mithril-materialized/commit/c8b854a35a89d5b83406a62846e46fe08aa73af1))


### Bug Fixes

* **styles:** complete compact minimal refinements ([2505965](https://github.com/erikvullings/mithril-materialized/commit/250596535c2f97c1196ee4ec5b3cd4ee6929cdf5))
* **styles:** polish compact minimal controls ([560c30f](https://github.com/erikvullings/mithril-materialized/commit/560c30f5ed5240f658f094f8bbd7ef229bb1c70a))
* **styles:** refine compact minimal controls ([c2957f4](https://github.com/erikvullings/mithril-materialized/commit/c2957f453b3a09d57812a7fff9920a8f340e5a9a))


### Features

* **styles:** add compact minimal preset ([d007648](https://github.com/erikvullings/mithril-materialized/commit/d007648cacbca9e0176425450945a1079c3a0080))


### BREAKING CHANGES

* SearchSelect, FileUpload, LikertScale, Rating, SingleRangeSlider, and DoubleRangeSlider now default their outer wrapper to col s12. Pass className: '' for classless inline layout or an explicit grid class for another width.

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>
* SearchSelect, FileUpload, LikertScale, Rating, SingleRangeSlider, and DoubleRangeSlider now default their outer wrappers to col s12.

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>

# [3.21.0](https://github.com/erikvullings/mithril-materialized/compare/v3.20.0...v3.21.0) (2026-09-09)


### Bug Fixes

* **ui:** correct layering and dark theme styles ([7d32909](https://github.com/erikvullings/mithril-materialized/commit/7d32909778d9994cd0d3cdb5bc0a79152f01a20b))


### Features

* **avatar:** add identity components ([d957a20](https://github.com/erikvullings/mithril-materialized/commit/d957a200e5385c8e546cca9818520159bf0c30dd))
* **command-palette:** add keyboard launcher ([dd4e889](https://github.com/erikvullings/mithril-materialized/commit/dd4e8897a5c453c9f1cf66a66f2304b90459767b))
* **display:** add skeleton and empty states ([c8036e8](https://github.com/erikvullings/mithril-materialized/commit/c8036e8659ec3eacea7566da2d10be1d699c3a2f))
* **snackbar:** add queued notifications ([1a13225](https://github.com/erikvullings/mithril-materialized/commit/1a13225b1f090ca851c935583188f0cb2567fd55))
* **virtualization:** add virtual list and table rows ([9b5572b](https://github.com/erikvullings/mithril-materialized/commit/9b5572ba2f6050615cc9681dd26a6fd561fb2f0f))

# [3.20.0](https://github.com/erikvullings/mithril-materialized/compare/v3.19.0...v3.20.0) (2026-09-09)


### Bug Fixes

* **menu:** refine theme-aware focus styles ([2c9a36d](https://github.com/erikvullings/mithril-materialized/commit/2c9a36da1c1b9f65d8b8f03da49b53eec10833ca))
* **overlays:** dismiss topmost layer first ([bfe96c1](https://github.com/erikvullings/mithril-materialized/commit/bfe96c192ad96fa799c23ffb4d0f8e4a3e669897))


### Features

* **menu:** add action and context menus ([d3c0c72](https://github.com/erikvullings/mithril-materialized/commit/d3c0c72f9cfccebc31e9363f59bcf7474e0f3baf))

# [3.19.0](https://github.com/erikvullings/mithril-materialized/compare/v3.18.0...v3.19.0) (2026-09-09)


### Features

* **dialog:** add dialog abstractions ([ed850a8](https://github.com/erikvullings/mithril-materialized/commit/ed850a8abf44c3b677a9ea580a8645c60732ffa1))

# [3.18.0](https://github.com/erikvullings/mithril-materialized/compare/v3.17.11...v3.18.0) (2026-09-09)


### Features

* **interactions:** improve picker and selection workflows ([0814b2e](https://github.com/erikvullings/mithril-materialized/commit/0814b2e6059cf6c76e94c4ea8bddea4ca6a3f3f5))

## [3.17.11](https://github.com/erikvullings/mithril-materialized/compare/v3.17.10...v3.17.11) (2026-09-08)


### Bug Fixes

* **pagination:** preserve page input drafts ([a84b1a9](https://github.com/erikvullings/mithril-materialized/commit/a84b1a96c967fed61c898b10302258082444be1a))

## [3.17.10](https://github.com/erikvullings/mithril-materialized/compare/v3.17.9...v3.17.10) (2026-09-08)


### Bug Fixes

* **pagination:** allow direct page entry ([01629f3](https://github.com/erikvullings/mithril-materialized/commit/01629f3acb3af1db30f6bda44ea0ca2ee70a3ce1))

## [3.17.9](https://github.com/erikvullings/mithril-materialized/compare/v3.17.8...v3.17.9) (2026-08-07)


### Bug Fixes

* **build:** pin TypeScript to ^5.9.3 — TS7 programmatic API incompatible with @rollup/plugin-typescript ([b9fd4c3](https://github.com/erikvullings/mithril-materialized/commit/b9fd4c34b40977b2ba84af1061d7db89d6702ab9))

## [3.17.8](https://github.com/erikvullings/mithril-materialized/compare/v3.17.7...v3.17.8) (2026-08-07)


### Bug Fixes

* **build:** pin TypeScript to ^5.9.3 until @rollup/plugin-typescript supports TS7 ([1c01c85](https://github.com/erikvullings/mithril-materialized/commit/1c01c85a84b264533a7073ec8048860a8054b2f3))
* **deps:** add pnpm overrides for transitive dev dependency vulnerabilities ([ae1af55](https://github.com/erikvullings/mithril-materialized/commit/ae1af552f5df7b7296dd65dbd8490fd471a4779f))
* **deps:** update minimum release age exclusions and add new package overrides ([98922b6](https://github.com/erikvullings/mithril-materialized/commit/98922b613aa4565e608a3f003866f8aae1203c2a))
* **modalpanel:** keep fixed-footer footer in flow ([5079cd7](https://github.com/erikvullings/mithril-materialized/commit/5079cd7a3e1a517aecc1ee02c43e2df0241378c3))
* **modalpanel:** restore modal sizing and close-focus accessibility ([b6f530b](https://github.com/erikvullings/mithril-materialized/commit/b6f530b4b99608d74e425e887716d164827837ab))
* remove concurrency group that was blocking release runs ([62740cd](https://github.com/erikvullings/mithril-materialized/commit/62740cdaea7a0d175cbd65be7aabdc3a8444b925))
* retrigger release after ci fixes ([aed7bde](https://github.com/erikvullings/mithril-materialized/commit/aed7bde2aba00a815e9766d8645349bfc593d073))
* retrigger release after pnpm version fix ([13833ef](https://github.com/erikvullings/mithril-materialized/commit/13833ef3abbfb46638ebef7e814a8f1caf34ea20))
* **sidenav:** extract inline styles to CSS, fix icon alignment and transition ([3748771](https://github.com/erikvullings/mithril-materialized/commit/3748771941b16a3e11277d1885e64b395375a2b5))

## [3.17.7](https://github.com/erikvullings/mithril-materialized/compare/v3.17.6...v3.17.7) (2026-07-29)


### Bug Fixes

* **ThemeSwitcher:** use MaterialIcon component for brightness_auto icon ([15034e3](https://github.com/erikvullings/mithril-materialized/commit/15034e3c3584b7de9c2e6db0d75a85c0c38ce64d))

## [3.17.6](https://github.com/erikvullings/mithril-materialized/compare/v3.17.5...v3.17.6) (2026-07-26)

## [3.17.5](https://github.com/erikvullings/mithril-materialized/compare/v3.17.4...v3.17.5) (2026-07-25)


### Bug Fixes

* **select:** restore modal dropdown pointer events ([06b0e72](https://github.com/erikvullings/mithril-materialized/commit/06b0e72e9308bfcae2e880d5edcbec717526b26a))

## [3.17.4](https://github.com/erikvullings/mithril-materialized/compare/v3.17.3...v3.17.4) (2026-07-24)


### Bug Fixes

* **switch:** align layout in form rows ([f90017f](https://github.com/erikvullings/mithril-materialized/commit/f90017f01cca6405966097151d3b2e1e652bdc61))

## [3.17.3](https://github.com/erikvullings/mithril-materialized/compare/v3.17.2...v3.17.3) (2026-07-24)


### Bug Fixes

* **input:** show number controls on hover ([fabbf99](https://github.com/erikvullings/mithril-materialized/commit/fabbf99e10c0c4004d9c24b597700023e896803e))

## [3.17.2](https://github.com/erikvullings/mithril-materialized/compare/v3.17.1...v3.17.2) (2026-07-24)


### Bug Fixes

* **input:** refine number controls and validation ([4dadc86](https://github.com/erikvullings/mithril-materialized/commit/4dadc86013d79dbe6627e9d2743ca93d7a910289))

## [3.17.1](https://github.com/erikvullings/mithril-materialized/compare/v3.17.0...v3.17.1) (2026-07-24)


### Bug Fixes

* **types:** migrate select tests to vitest and restore workspace typecheck ([be3943c](https://github.com/erikvullings/mithril-materialized/commit/be3943c5734be9f9504e43f8b541a92246a9aa6e))

# [3.17.0](https://github.com/erikvullings/mithril-materialized/compare/v3.16.0...v3.17.0) (2026-07-24)


### Bug Fixes

* **button:** use native action semantics ([ca81645](https://github.com/erikvullings/mithril-materialized/commit/ca816455b713d1a206f6c8d89cef658cca04135c))
* **example:** align misc rows and restore badge showcase spacing ([fa92326](https://github.com/erikvullings/mithril-materialized/commit/fa9232644bf2d10fa2a0570a032f9350a82d5237))
* **example:** align toggle group with page content ([126c8cc](https://github.com/erikvullings/mithril-materialized/commit/126c8ccdf498e25fa483146cbf68e5db3509bf26))
* **example:** resolve layout imports ([a5bae7c](https://github.com/erikvullings/mithril-materialized/commit/a5bae7cc5e28c76a1136329b1b8db495614467d0))
* **toggle-group:** center button contents ([d914a8a](https://github.com/erikvullings/mithril-materialized/commit/d914a8a8aa2160ce3d73bc0bd3cb18fe821483c7))


### Features

* add combobox and async search ([ca62e3b](https://github.com/erikvullings/mithril-materialized/commit/ca62e3bced214263ac58dbfefbc018e9cf179120))
* add form section primitives ([7956e29](https://github.com/erikvullings/mithril-materialized/commit/7956e292d3501025f946d5f608d2d7e9950115b6))
* **example:** add live theme color palettes ([e2f5b1d](https://github.com/erikvullings/mithril-materialized/commit/e2f5b1df0322a524ab1ccdb63ddeca00766b7002))
* **example:** add syntax highlighted code blocks ([a9b4f76](https://github.com/erikvullings/mithril-materialized/commit/a9b4f7665a33148d8bc0944e647725884ad8bbca))
* **input:** theme number controls and range values ([2a6393a](https://github.com/erikvullings/mithril-materialized/commit/2a6393a039a4c103de9006d765c5fcb7680a78a2))
* **search-select:** add async combobox states and themed error styling ([796f9e7](https://github.com/erikvullings/mithril-materialized/commit/796f9e7ed9d82b1f43ce0f12a332a5e3250e6095))
* **select:** add multi summary mode and outlined variant ([5bfc8af](https://github.com/erikvullings/mithril-materialized/commit/5bfc8af994e0439aa2402e75c0ca4264df384890))

# [3.16.0](https://github.com/erikvullings/mithril-materialized/compare/v3.15.0...v3.16.0) (2026-04-07)


### Bug Fixes

* **ci:** force Node 24 runtime for skill-review workflow ([e6f723f](https://github.com/erikvullings/mithril-materialized/commit/e6f723f45f08570e7078e126dae229a13cb757cc))
* **datepicker:** trigger redraw after month and year selection ([9452a11](https://github.com/erikvullings/mithril-materialized/commit/9452a11caa91c2d04568439148466896022ada33))
* **example:** remove keys from sidenav vnodes to prevent Mithril fragment error ([4c04305](https://github.com/erikvullings/mithril-materialized/commit/4c04305f7d0da939cfd6d8e954ccaa65d90864f0))
* Propagate sidenav scrollbar styling from library ([9051f9c](https://github.com/erikvullings/mithril-materialized/commit/9051f9cf3b8a51911014cbb2a31eacc6b17abf44))
* **tests:** update type assertions and imports in test files ([5e264c4](https://github.com/erikvullings/mithril-materialized/commit/5e264c4c6ac62d7ea9ac08f78c902a603811f393))
* upgrade TypeScript 6 compatibility ([c33ae9a](https://github.com/erikvullings/mithril-materialized/commit/c33ae9a6cb86c4268660969ba3d78e2959ee8f23))


### Features

* **example:** sidenav layout with component search + home page v3.15 ([966caaf](https://github.com/erikvullings/mithril-materialized/commit/966caaf51c4453f06433a48c88c66e30b43b1cab))
* optimize skill scores for mithril-materialized ([3a00339](https://github.com/erikvullings/mithril-materialized/commit/3a00339c6fbb5aa1f238a6f049090bd8e6d12d5f))

# [3.15.0](https://github.com/erikvullings/mithril-materialized/compare/v3.14.5...v3.15.0) (2026-03-19)


### Features

* add CSS documentation section with collapsible Sidenav ([6a68728](https://github.com/erikvullings/mithril-materialized/commit/6a68728e45e69d29b2e6cdf0c810be526f7090e5))
* DataTable includes horizontal srolling when responsive. ([45ac13d](https://github.com/erikvullings/mithril-materialized/commit/45ac13d0edf9691b1f61caf708d1a5f8157068f9))

## [3.14.5](https://github.com/erikvullings/mithril-materialized/compare/v3.14.4...v3.14.5) (2026-01-26)


### Bug Fixes

* ThemeManager supports own settings object ([ccfa232](https://github.com/erikvullings/mithril-materialized/commit/ccfa232a8773223251a3ec38ae8a70e38488591a))

## [3.14.4](https://github.com/erikvullings/mithril-materialized/compare/v3.14.3...v3.14.4) (2026-01-22)


### Bug Fixes

* ConfirmButton should align with other buttons. ([34d6128](https://github.com/erikvullings/mithril-materialized/commit/34d61286f1acb382e326be80cd0ed20377873b53))

## [3.14.3](https://github.com/erikvullings/mithril-materialized/compare/v3.14.2...v3.14.3) (2026-01-21)


### Bug Fixes

* Modal examples need to close on action click. ([b71382a](https://github.com/erikvullings/mithril-materialized/commit/b71382a17e83bd4c1acd13585688ce4ab4342446))

## [3.14.2](https://github.com/erikvullings/mithril-materialized/compare/v3.14.1...v3.14.2) (2026-01-20)


### Bug Fixes

* MaterialIcon reverts to material-icon if string is unknown. ([d087272](https://github.com/erikvullings/mithril-materialized/commit/d087272307c5a7b77dfaf5902bd2596269d6ce62))

## [3.14.1](https://github.com/erikvullings/mithril-materialized/compare/v3.14.0...v3.14.1) (2026-01-20)


### Bug Fixes

* Warn when MaterialIcon is not found. ([1fdcb0d](https://github.com/erikvullings/mithril-materialized/commit/1fdcb0d8abf4c201176856ac0814ef1f23e5f75b))

# [3.14.0](https://github.com/erikvullings/mithril-materialized/compare/v3.13.0...v3.14.0) (2026-01-19)


### Features

* Added ConfirmButton. You have to press twice to actually confirm the action, e.g. deleting an item. ([42a734e](https://github.com/erikvullings/mithril-materialized/commit/42a734e03ff5e967925ba6994a7f69c279453017))

# [3.13.0](https://github.com/erikvullings/mithril-materialized/compare/v3.12.0...v3.13.0) (2026-01-15)


### Bug Fixes

* Rating didn't display tooltips. ([ddb90b4](https://github.com/erikvullings/mithril-materialized/commit/ddb90b41f1c191cb55eafbc4db872320ffbc517d))


### Features

* Collection items can contain rich content using the `content ([780aca0](https://github.com/erikvullings/mithril-materialized/commit/780aca0f66ab78d1f9a295a024e1dfd8eebe5028))
* LikertScale component created ([dcd4d1c](https://github.com/erikvullings/mithril-materialized/commit/dcd4d1c91e2cdae3b3d4d2b37c4a899fbc4a28f7))

# [3.12.0](https://github.com/erikvullings/mithril-materialized/compare/v3.11.0...v3.12.0) (2026-01-09)


### Features

* Add comprehensive mithril-materialized-ui Claude skill ([999f4e5](https://github.com/erikvullings/mithril-materialized/commit/999f4e557e5865af159d71009d0f65691dbe3c54))
* Enhance skill with complete CSS variables and TypeScript examples ([7f5f233](https://github.com/erikvullings/mithril-materialized/commit/7f5f2332dec41004929460ffb8c3fa56004791fc))

# [3.11.0](https://github.com/erikvullings/mithril-materialized/compare/v3.10.0...v3.11.0) (2026-01-07)


### Features

* Toasts with simple actions (undo, confirmation), classes ([c5d79f0](https://github.com/erikvullings/mithril-materialized/commit/c5d79f0b84d7744dacfe44783df9b59fbd057d86))

# [3.10.0](https://github.com/erikvullings/mithril-materialized/compare/v3.9.0...v3.10.0) (2025-12-28)


### Features

* New component, Badge (see https://erikvullings.github.io/mithril-materialized/index.html#!/misc). ([f966cd1](https://github.com/erikvullings/mithril-materialized/commit/f966cd181e4fec7e532f1a47ef401841a24760a7))

# [3.9.0](https://github.com/erikvullings/mithril-materialized/compare/v3.8.0...v3.9.0) (2025-12-27)


### Features

* New components, CircularProgress and LinearProgress. ([d3ca98d](https://github.com/erikvullings/mithril-materialized/commit/d3ca98da393435cf9ae59f35f2204aceae9fba98))

# [3.8.0](https://github.com/erikvullings/mithril-materialized/compare/v3.7.0...v3.8.0) (2025-12-27)


### Features

* New components, ToggleGroup and ToggleButton. ([a0b8cf5](https://github.com/erikvullings/mithril-materialized/commit/a0b8cf5cf575c1a775ef448638baa7070c7d24a1))

# [3.7.0](https://github.com/erikvullings/mithril-materialized/compare/v3.6.0...v3.7.0) (2025-12-24)


### Bug Fixes

* TimeRangePicker supporting analog clocks too, and two new components, AnalogClock and DigitalClock. ([d84d257](https://github.com/erikvullings/mithril-materialized/commit/d84d2574d44c37a0f074c509d96c467fce060dae))


### Features

* Added new TimeRangePicker component, Timepicker now also supports ([6cf4379](https://github.com/erikvullings/mithril-materialized/commit/6cf437900ca298415e9394eb51c87455563bbf76))

# [3.6.0](https://github.com/erikvullings/mithril-materialized/compare/v3.5.10...v3.6.0) (2025-12-23)


### Features

* The search-select implements a limit to the number of items to ([5b8bf92](https://github.com/erikvullings/mithril-materialized/commit/5b8bf92cbe728aee769f2a584eb1bf0b8d418634))

## [3.5.10](https://github.com/erikvullings/mithril-materialized/compare/v3.5.9...v3.5.10) (2025-12-22)


### Bug Fixes

* TextArea alignment and initial height calculations updated. ([cf1c837](https://github.com/erikvullings/mithril-materialized/commit/cf1c8377d32f87226f3a242cb56c29bfabeea433))
* The Collabsible background and border colors, and shading, were ([90e288a](https://github.com/erikvullings/mithril-materialized/commit/90e288aa9c399abf04d53a2ddc6561674b801435))
* The DatePicker prev and next months buttons were not theme aware. ([e5913ed](https://github.com/erikvullings/mithril-materialized/commit/e5913ed1dc83400c84d7bfff0fcb7a71e9745ab6))
* The MaterialBox was using too many inline styles, and when a style ([21a8149](https://github.com/erikvullings/mithril-materialized/commit/21a8149a60bd3e1f5790aef32590b45dbc58c767))
* TimePicker wasn't fully i18n aware, and the width of the left part ([c9ef28f](https://github.com/erikvullings/mithril-materialized/commit/c9ef28f80087b534f6f5f154121fc606d0c8d94f))

## [3.5.9](https://github.com/erikvullings/mithril-materialized/compare/v3.5.8...v3.5.9) (2025-12-22)


### Bug Fixes

* Modal's new property closeOnButtonClick is by default false. This ([c32a25e](https://github.com/erikvullings/mithril-materialized/commit/c32a25e5688680f2cb9816616a01621d83defa73))

## [3.5.8](https://github.com/erikvullings/mithril-materialized/compare/v3.5.7...v3.5.8) (2025-12-21)


### Bug Fixes

* An InputCheckbox should not use a p as main element, as often ([491defb](https://github.com/erikvullings/mithril-materialized/commit/491defbf97446c1019bf8ee858cc5b5fdf512ee5))

## [3.5.7](https://github.com/erikvullings/mithril-materialized/compare/v3.5.6...v3.5.7) (2025-12-21)


### Bug Fixes

* Close [#26](https://github.com/erikvullings/mithril-materialized/issues/26), DatePicker range bug. ([8d1ddc8](https://github.com/erikvullings/mithril-materialized/commit/8d1ddc8a73d7fad73dbfcb41f5b664362b58e6a2))

## [3.5.6](https://github.com/erikvullings/mithril-materialized/compare/v3.5.5...v3.5.6) (2025-12-21)


### Bug Fixes

* Added feature to optionally NOT close on button click by setting ([7a55a63](https://github.com/erikvullings/mithril-materialized/commit/7a55a63cc4b561b8921cb207340f1e96fada868b))

## [3.5.5](https://github.com/erikvullings/mithril-materialized/compare/v3.5.4...v3.5.5) (2025-10-30)


### Bug Fixes

* Sidebar footer to bottom, sidebar menu items with onclick ignore default link following behaviour. ([ae19938](https://github.com/erikvullings/mithril-materialized/commit/ae199381d90b4a55e45197a3efff9322c78bfd8b))

## [3.5.4](https://github.com/erikvullings/mithril-materialized/compare/v3.5.3...v3.5.4) (2025-10-30)


### Bug Fixes

* sidenav theme, added support for custom icons, header and footer. ([a8f12e4](https://github.com/erikvullings/mithril-materialized/commit/a8f12e46950aea697f650f2813b48c0e8fcc10b4))

## [3.5.3](https://github.com/erikvullings/mithril-materialized/compare/v3.5.2...v3.5.3) (2025-10-20)


### Bug Fixes

* When Option options were undefined, the Option component would crash. ([1aa9115](https://github.com/erikvullings/mithril-materialized/commit/1aa9115f95acfd9568f461465a6701d4c7772a73))

## [3.5.2](https://github.com/erikvullings/mithril-materialized/compare/v3.5.1...v3.5.2) (2025-10-20)


### Bug Fixes

* When Select options were undefined, the Select component would crash. ([a17af97](https://github.com/erikvullings/mithril-materialized/commit/a17af97895126cda92d874d7a450f40d66fbf778))

## [3.5.1](https://github.com/erikvullings/mithril-materialized/compare/v3.5.0...v3.5.1) (2025-10-18)


### Bug Fixes

* Prevent validation styling on readonly/disabled inputs ([9418d53](https://github.com/erikvullings/mithril-materialized/commit/9418d53468b79678ea3bfc5e1718f7d87f3ac7af)), closes [#22](https://github.com/erikvullings/mithril-materialized/issues/22)

# [3.5.0](https://github.com/erikvullings/mithril-materialized/compare/v3.4.5...v3.5.0) (2025-10-18)


### Features

* Enhanced sidenav - can be collapsed or expanded, left or right, and can have submenu items ([19cac8e](https://github.com/erikvullings/mithril-materialized/commit/19cac8e0d5a6741b1f93a609f969d967850aacea))

## [3.4.5](https://github.com/erikvullings/mithril-materialized/compare/v3.4.4...v3.4.5) (2025-09-24)


### Bug Fixes

* Added m.redraw to update autocomplete ([4ea64bd](https://github.com/erikvullings/mithril-materialized/commit/4ea64bdc3b6e12eda277147caa9de4897dfd3ea1))

## [3.4.4](https://github.com/erikvullings/mithril-materialized/compare/v3.4.3...v3.4.4) (2025-09-18)


### Bug Fixes

* Add m.redraw to event handlers ([fb20901](https://github.com/erikvullings/mithril-materialized/commit/fb2090189b21e4ee60f5420aa825afe80c99b33d))

## [3.4.3](https://github.com/erikvullings/mithril-materialized/compare/v3.4.2...v3.4.3) (2025-09-17)


### Bug Fixes

* switch aria warning due to using the same id twice. ([cfd9966](https://github.com/erikvullings/mithril-materialized/commit/cfd9966bbc8bedfa58cbed33210248df9efda725))

## [3.4.2](https://github.com/erikvullings/mithril-materialized/compare/v3.4.1...v3.4.2) (2025-09-16)


### Bug Fixes

* removed console.log in select ([45ae3a3](https://github.com/erikvullings/mithril-materialized/commit/45ae3a30845287905d706adfa777b5ba0b34d1f4))

## [3.4.1](https://github.com/erikvullings/mithril-materialized/compare/v3.4.0...v3.4.1) (2025-09-16)


### Bug Fixes

* autocomplete ignored selected value ([c9a9eab](https://github.com/erikvullings/mithril-materialized/commit/c9a9eab90cc944c1e5465af1d64e2476fe2824f7))
* chip close icon alignment ([c8b473d](https://github.com/erikvullings/mithril-materialized/commit/c8b473dbd2fdcfbc570c291f2dfaa201caa253eb))
* dropdown and select inside modal did not show options list correctly ([13b612f](https://github.com/erikvullings/mithril-materialized/commit/13b612f0eb134d2655a25093ce9904893626bdbd))
* modal should not block event handlers for children ([e59f426](https://github.com/erikvullings/mithril-materialized/commit/e59f42629e9cd6f1663272e974d9d3584b687475))
* rangeinput should respect controlled state, and invoke onchange when loosing focus ([2dcc99c](https://github.com/erikvullings/mithril-materialized/commit/2dcc99c74b899a4d5c881f29a0b14bca00e204eb))
* remove superfluous m.redraw calls ([0ff4302](https://github.com/erikvullings/mithril-materialized/commit/0ff43026aa38b6ced213ed0d59003ea5c93afe5e))

# [3.4.0](https://github.com/erikvullings/mithril-materialized/compare/v3.3.8...v3.4.0) (2025-09-15)


### Bug Fixes

* Added waves effect to FAB ([bf3e9f7](https://github.com/erikvullings/mithril-materialized/commit/bf3e9f77d61b03fc7f8c0bbbb86c0058700fb39e))
* MaterialIcon svg size and theme toggle icon size. ([3cad6df](https://github.com/erikvullings/mithril-materialized/commit/3cad6df9873bd1870c589e734a1d686e18210897))


### Features

* Added waves effect to button clicks ([c1c5e78](https://github.com/erikvullings/mithril-materialized/commit/c1c5e78d0c20f547f55cf5389087bb0170b3f3f8))

## [3.3.8](https://github.com/erikvullings/mithril-materialized/compare/v3.3.7...v3.3.8) (2025-09-13)


### Bug Fixes

* On programmatic setting a value, label activity status for TextInput, TextArea height calc. ([8e1466e](https://github.com/erikvullings/mithril-materialized/commit/8e1466eccfa65545eb1663164944e03eae0088d7))

## [3.3.7](https://github.com/erikvullings/mithril-materialized/compare/v3.3.6...v3.3.7) (2025-09-12)


### Bug Fixes

* support for images (img) in select options. ([cc6e3eb](https://github.com/erikvullings/mithril-materialized/commit/cc6e3eb364c4ee4eff4c3145c9ff6b534c6824fa))

## [3.3.6](https://github.com/erikvullings/mithril-materialized/compare/v3.3.5...v3.3.6) (2025-09-12)


### Bug Fixes

* modal does not require id ([86edf50](https://github.com/erikvullings/mithril-materialized/commit/86edf503e8e07276bfa3496e01e29a851705b7fa))
* simplified wizard style ([148d63c](https://github.com/erikvullings/mithril-materialized/commit/148d63c20005b6c1ec671ca00bd6f9bde3b801bb))

## [3.3.5](https://github.com/erikvullings/mithril-materialized/compare/v3.3.4...v3.3.5) (2025-09-10)


### Bug Fixes

* ThemeSwitcher relied on material-icons. Removed dependency and included svg. ([f970961](https://github.com/erikvullings/mithril-materialized/commit/f970961abfe5193cea951769dbb7446ad4d60312))

## [3.3.4](https://github.com/erikvullings/mithril-materialized/compare/v3.3.3...v3.3.4) (2025-09-10)


### Bug Fixes

* wizard example not working ([1db99b2](https://github.com/erikvullings/mithril-materialized/commit/1db99b2a58cac615090074942e98c088dc8aa35b))

## [3.3.3](https://github.com/erikvullings/mithril-materialized/compare/v3.3.2...v3.3.3) (2025-09-08)


### Bug Fixes

* disabled checked checkbox style ([fa9e86f](https://github.com/erikvullings/mithril-materialized/commit/fa9e86f7899a855fbc3aaeb319259b63271ea0ff))

## [3.3.2](https://github.com/erikvullings/mithril-materialized/compare/v3.3.1...v3.3.2) (2025-09-05)


### Bug Fixes

* disabled checkbox style ([6bcc7d9](https://github.com/erikvullings/mithril-materialized/commit/6bcc7d957816ea461e8ef61ef0b5b9a214b5af3d))

## [3.3.1](https://github.com/erikvullings/mithril-materialized/compare/v3.3.0...v3.3.1) (2025-09-04)


### Bug Fixes

* textarea line height, example ([014f5a0](https://github.com/erikvullings/mithril-materialized/commit/014f5a06e712bad219a940a6becebb301edf5b14))

# [3.3.0](https://github.com/erikvullings/mithril-materialized/compare/v3.2.2...v3.3.0) (2025-09-03)


### Bug Fixes

* Add warnings when controlled mode is incomplete (e.g. no event handlers) ([4507560](https://github.com/erikvullings/mithril-materialized/commit/4507560799e235450336eadad2b099485f049150))
* Improved theming support for data tables ([8f26a73](https://github.com/erikvullings/mithril-materialized/commit/8f26a730b288bf0402a720cfb8c9308430ccae30))


### Features

* RatingControl component added ([8e4ec2b](https://github.com/erikvullings/mithril-materialized/commit/8e4ec2b26edcd077988c2831c15a53badcfee761))

## [3.2.2](https://github.com/erikvullings/mithril-materialized/compare/v3.2.1...v3.2.2) (2025-09-01)


### Bug Fixes

* Character counter inline style to css, removed margin-top to match helper text position. ([456447b](https://github.com/erikvullings/mithril-materialized/commit/456447b73e7ecdaa22270861f1633508b993c70e))
* TextArea height calculation ([31ec0d3](https://github.com/erikvullings/mithril-materialized/commit/31ec0d3e11b1c4b6bd9f2edc814bf4a8d47386ef))

## [3.2.1](https://github.com/erikvullings/mithril-materialized/compare/v3.2.0...v3.2.1) (2025-08-30)


### Bug Fixes

* keyboard interaction in dropdown. ([cafe32a](https://github.com/erikvullings/mithril-materialized/commit/cafe32ab8936edf6c672a8adbb52f975d6bba2f5))

# [3.2.0](https://github.com/erikvullings/mithril-materialized/compare/v3.1.0...v3.2.0) (2025-08-30)


### Bug Fixes

* Make iconClass less restrictive. ([39b8aa9](https://github.com/erikvullings/mithril-materialized/commit/39b8aa9bab43f149760228b1bbf98a94c6be7b93))


### Features

* most components can now operate in controlled or uncontrolled mode. ([8c44672](https://github.com/erikvullings/mithril-materialized/commit/8c4467248f8f1a217a1d9302d730e099e9743e56))

# [3.1.0](https://github.com/erikvullings/mithril-materialized/compare/v3.0.0...v3.1.0) (2025-08-26)

# [3.0.0](https://github.com/erikvullings/mithril-materialized/compare/v2.0.1...v3.0.0) (2025-08-26)


### Bug Fixes

* correct modal examples to show proper usage ([7bae1ee](https://github.com/erikvullings/mithril-materialized/commit/7bae1eecd512c8932fc434634d51afb0997f7bfa))
* simplify Button variant API and remove broken modalId functionality ([297640d](https://github.com/erikvullings/mithril-materialized/commit/297640d1e293c08e8e8c0ed4abb311e259a95d4b))


### BREAKING CHANGES

* Button variant prop changed from complex object to simple string

- Changed ButtonVariant from complex discriminated union to simple string type
- Removed broken modalId functionality that was incompatible with CSS-only modals
- Simplified variant API: 'button' | 'submit' | 'reset' instead of objects
- Updated JSDoc examples to show cleaner, simpler usage
- Fixed button tests to match new simplified API
- All existing functionality preserved except modal triggers

Migration:
Before: variant: { type: 'submit' }
After:  variant: 'submit'

Before: modalId: 'my-modal' (broken)
After:  Use modal state management with isOpen/onToggle

## [2.0.1](https://github.com/erikvullings/mithril-materialized/compare/v2.0.0...v2.0.1) (2025-08-26)


### Bug Fixes

* resolve Mithril attrs reuse warnings ([79c8446](https://github.com/erikvullings/mithril-materialized/commit/79c8446723d89ce1317c88d0d6af2c4d3f20091f))

# [2.0.0](https://github.com/erikvullings/mithril-materialized/compare/v1.4.2...v2.0.0) (2025-08-26)


* feat!: remove external JS library dependencies ([0f122ae](https://github.com/erikvullings/mithril-materialized/commit/0f122aed3d8f116021da0a0e56735e199c8633ee))


### Bug Fixes

* correct CSS import path and ensure full CSS bundle ([e55cc68](https://github.com/erikvullings/mithril-materialized/commit/e55cc688b7d935d16acbddcb90f6d4d27c89f8e0))
* correct module resolution by fixing package.json exports ([2d81de1](https://github.com/erikvullings/mithril-materialized/commit/2d81de15ffc46ed88b05aa49de7cd8d8c7c8a25b))
* date range picker input display formatting ([8689dce](https://github.com/erikvullings/mithril-materialized/commit/8689dce06be62b7b3495a57ac9da8921a7141f95))
* ensure consistent CSS output between index.css and index.min.css ([262a2fd](https://github.com/erikvullings/mithril-materialized/commit/262a2fd03f0787311fd1ab9274e27e3ea5fcd70b))
* resolve range slider drag and tab navigation issues ([6899db7](https://github.com/erikvullings/mithril-materialized/commit/6899db7451cd0639808287901def0c60863d3120))
* update failing tests to match component behavior ([a2b6e83](https://github.com/erikvullings/mithril-materialized/commit/a2b6e83f123536468f5174f4504e159bf35c30a2))


### Features

* Add layout components and enhance RangeInput ([8592d4b](https://github.com/erikvullings/mithril-materialized/commit/8592d4bdb6c9fb63b70c6c09a1c15362a5a369ad))
* comprehensive dark theme improvements, modal fixes, and component enhancements ([bcca040](https://github.com/erikvullings/mithril-materialized/commit/bcca040574bad7ee4332da05b9e0a2c725c7f62b))
* Create new beta release ([a2b1379](https://github.com/erikvullings/mithril-materialized/commit/a2b13796c146a6dec60b52c3f8ebcbccf50b89df))
* enhance RangeInput with vertical and double-thumb support ([8f73efd](https://github.com/erikvullings/mithril-materialized/commit/8f73efd5180f034e88007d83bdc0c3791618787c))
* enhance TreeView with connector line improvements ([077a0a6](https://github.com/erikvullings/mithril-materialized/commit/077a0a6d4b7d9d98c3fa28add4f634d79bdf6586))
* finalize semantic-release configuration and version alignment ([af86262](https://github.com/erikvullings/mithril-materialized/commit/af862624a880df96fe1a54fafb4863d958dc9daf))
* implement comprehensive date range picker functionality ([cda1b55](https://github.com/erikvullings/mithril-materialized/commit/cda1b55013ad0e5fe81ba8c6571a3c480a4b8270))
* initialize release candidate branch with v2.0.0-rc.1 ([5019823](https://github.com/erikvullings/mithril-materialized/commit/501982364c8ec423c78c0e98bc7d754943fe0bc0))
* trigger v2.0.0 stable release from rc.2 ([f644dbf](https://github.com/erikvullings/mithril-materialized/commit/f644dbfab837faf3f9ae5c28443b91cfd6863c14))


### BREAKING CHANGES

* Promote release candidate to stable v2.0.0
* DatePicker onSelect callback now receives (startDate, endDate) for range mode

Closes: date range picker implementation
* Removed external JavaScript library dependencies to reduce bundle size and improve performance. This may affect components that previously relied on external libraries.

# [2.0.0-rc.2](https://github.com/erikvullings/mithril-materialized/compare/v2.0.0-rc.1...v2.0.0-rc.2) (2025-08-26)

# [2.0.0-rc.1](https://github.com/erikvullings/mithril-materialized/compare/v1.4.2...v2.0.0-rc.1) (2025-08-25)


* feat!: remove external JS library dependencies ([0f122ae](https://github.com/erikvullings/mithril-materialized/commit/0f122aed3d8f116021da0a0e56735e199c8633ee))


### Bug Fixes

* correct CSS import path and ensure full CSS bundle ([e55cc68](https://github.com/erikvullings/mithril-materialized/commit/e55cc688b7d935d16acbddcb90f6d4d27c89f8e0))
* correct module resolution by fixing package.json exports ([2d81de1](https://github.com/erikvullings/mithril-materialized/commit/2d81de15ffc46ed88b05aa49de7cd8d8c7c8a25b))
* date range picker input display formatting ([8689dce](https://github.com/erikvullings/mithril-materialized/commit/8689dce06be62b7b3495a57ac9da8921a7141f95))
* ensure consistent CSS output between index.css and index.min.css ([262a2fd](https://github.com/erikvullings/mithril-materialized/commit/262a2fd03f0787311fd1ab9274e27e3ea5fcd70b))
* resolve range slider drag and tab navigation issues ([6899db7](https://github.com/erikvullings/mithril-materialized/commit/6899db7451cd0639808287901def0c60863d3120))
* update failing tests to match component behavior ([a2b6e83](https://github.com/erikvullings/mithril-materialized/commit/a2b6e83f123536468f5174f4504e159bf35c30a2))


### Features

* Add layout components and enhance RangeInput ([8592d4b](https://github.com/erikvullings/mithril-materialized/commit/8592d4bdb6c9fb63b70c6c09a1c15362a5a369ad))
* comprehensive dark theme improvements, modal fixes, and component enhancements ([bcca040](https://github.com/erikvullings/mithril-materialized/commit/bcca040574bad7ee4332da05b9e0a2c725c7f62b))
* Create new beta release ([a2b1379](https://github.com/erikvullings/mithril-materialized/commit/a2b13796c146a6dec60b52c3f8ebcbccf50b89df))
* enhance RangeInput with vertical and double-thumb support ([8f73efd](https://github.com/erikvullings/mithril-materialized/commit/8f73efd5180f034e88007d83bdc0c3791618787c))
* enhance TreeView with connector line improvements ([077a0a6](https://github.com/erikvullings/mithril-materialized/commit/077a0a6d4b7d9d98c3fa28add4f634d79bdf6586))
* finalize semantic-release configuration and version alignment ([af86262](https://github.com/erikvullings/mithril-materialized/commit/af862624a880df96fe1a54fafb4863d958dc9daf))
* implement comprehensive date range picker functionality ([cda1b55](https://github.com/erikvullings/mithril-materialized/commit/cda1b55013ad0e5fe81ba8c6571a3c480a4b8270))
* initialize release candidate branch with v2.0.0-rc.1 ([5019823](https://github.com/erikvullings/mithril-materialized/commit/501982364c8ec423c78c0e98bc7d754943fe0bc0))


### BREAKING CHANGES

* DatePicker onSelect callback now receives (startDate, endDate) for range mode

Closes: date range picker implementation
* Removed external JavaScript library dependencies to reduce bundle size and improve performance. This may affect components that previously relied on external libraries.

# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Features
- Complete dependency update including Mithril 2.3.5
- Add layout components and enhance RangeInput
- Comprehensive date range picker functionality  
- Dark theme improvements, modal fixes, and component enhancements
- Enhanced RangeInput with vertical and double-thumb support
- Enhanced TreeView with connector line improvements

### Bug Fixes
- Date range picker input display formatting
- Range slider drag and tab navigation issues

### Dependencies
- Updated semantic-release and plugins
- Updated mithril 2.3.3 → 2.3.5
- Updated webpack and build tools
- Updated testing dependencies  
- Updated pnpm 10.11.0 → 10.15.0

### BREAKING CHANGES
- DatePicker onSelect callback now receives (startDate, endDate) for range mode

## [1.4.2] - 2023-09-19

### Bug Fixes
- **autocomplete:** fix callback function signature
