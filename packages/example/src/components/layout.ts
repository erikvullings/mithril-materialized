import m, { FactoryComponent, Vnode } from 'mithril';
import { dashboardSvc, searchIndex, SearchEntry } from '../services/dashboard-service.js';
import { DashboardGroup } from '../models/dashboard.js';
import { Sidenav, TextInput, ThemeToggle } from 'mithril-materialized';
import logo from '../assets/favicon-32x32.png';
import './layout.css';

interface NavGroup {
  id: DashboardGroup;
  label: string;
  icon: string;
}

const NAV_GROUPS: NavGroup[] = [
  { id: 'general', label: 'General', icon: 'home' },
  { id: 'forms', label: 'Forms & Inputs', icon: 'edit' },
  { id: 'components', label: 'Components', icon: 'widgets' },
  { id: 'display', label: 'Display', icon: 'view_module' },
  { id: 'styling', label: 'Styling', icon: 'palette' },
];

const DESKTOP_BP = 992;

const navigateTo = (entry: SearchEntry) => {
  m.route.set(entry.route);
  if (entry.hash) {
    setTimeout(() => {
      document.getElementById(entry.hash!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }
};

const isActive = (route: string) => m.route.get().startsWith(route);

const disableSearchCorrections = (dom: Element) => {
  const input = dom.querySelector<HTMLInputElement>('input');
  if (!input) return;
  (input as HTMLInputElement & { autocorrect: boolean }).autocorrect = false;
  input.spellcheck = false;
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('spellcheck', 'false');
};

export const Layout: FactoryComponent = () => {
  let isDesktop = window.innerWidth >= DESKTOP_BP;
  let sidenavOpen = isDesktop;
  let hamburgerElement: HTMLButtonElement | undefined;
  let searchQuery = '';
  let showSearchResults = false;
  let activeSearchIndex = -1;
  const openGroups = new Set<DashboardGroup>(['general', 'forms', 'components', 'display', 'styling']);

  const onResize = () => {
    const nowDesktop = window.innerWidth >= DESKTOP_BP;
    if (nowDesktop !== isDesktop) {
      isDesktop = nowDesktop;
      sidenavOpen = nowDesktop;
      m.redraw();
    }
  };

  const filteredResults = () => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [] as SearchEntry[];
    return searchIndex
      .filter((e) => e.title.toLowerCase().includes(q) || e.page.toLowerCase().includes(q))
      .slice(0, 14);
  };

  const pages = () => dashboardSvc.getList().filter((d) => d.visible);
  const selectSearchResult = (entry: SearchEntry) => {
    navigateTo(entry);
    searchQuery = '';
    showSearchResults = false;
    activeSearchIndex = -1;
    if (!isDesktop) sidenavOpen = false;
  };
  const focusNavigation = () => {
    document
      .querySelector<HTMLElement>('.mm-layout > .sidenav a, .mm-layout > .sidenav button, .mm-layout > .sidenav input')
      ?.focus();
  };

  return {
    oninit: () => {
      window.addEventListener('resize', onResize);
    },
    onremove: () => {
      window.removeEventListener('resize', onResize);
    },

    view: (vnode: Vnode) => {
      const results = filteredResults();

      return m('.mm-layout', [
        m(
          Sidenav,
          {
            isOpen: sidenavOpen,
            onToggle: (open) => {
              const wasOpen = sidenavOpen;
              sidenavOpen = open;
              if (wasOpen && !open) {
                m.redraw.sync();
                hamburgerElement?.focus();
              }
            },
            mode: 'overlay',
            width: 260,
            showBackdrop: !isDesktop,
            closeOnBackdropClick: true,
            closeOnEscape: true,
            header: {
              text: 'Mithril-materialized',
              icon: { type: 'image', content: logo },
              className: 'mm-sidenav-header',
            },
            footer: {
              text: 'GitHub',
              icon: 'code',
              href: 'https://github.com/erikvullings/mithril-materialized',
              className: 'mm-sidenav-footer-link',
            },
          },
          [
            // ── Search ─────────────────────────────────────────────────
            m('li.mm-search-li', [
              m('.mm-search', {
                oncreate: ({ dom }) => disableSearchCorrections(dom),
                onupdate: ({ dom }) => disableSearchCorrections(dom),
              }, [
                m(TextInput, {
                  className: 'mm-search-field',
                  placeholder: 'Search components',
                  iconName: 'search',
                  value: searchQuery,
                  canClear: true,
                  autocomplete: 'off',
                  autocapitalize: 'none',
                  role: 'combobox',
                  'aria-label': 'Search components',
                  'aria-autocomplete': 'list',
                  'aria-expanded': showSearchResults && results.length > 0 ? 'true' : 'false',
                  'aria-controls': 'mm-component-search-results',
                  'aria-activedescendant': showSearchResults && activeSearchIndex >= 0
                    ? `mm-component-search-result-${activeSearchIndex}` : undefined,
                  oninput: (value: string) => {
                    searchQuery = value || '';
                    showSearchResults = searchQuery.trim().length > 0;
                    activeSearchIndex = -1;
                  },
                  onkeydown: (event: KeyboardEvent) => {
                    if (event.isComposing) return;
                    const currentResults = filteredResults();
                    if (event.key === 'Escape' && showSearchResults) {
                      event.preventDefault();
                      showSearchResults = false;
                      activeSearchIndex = -1;
                    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && currentResults.length) {
                      event.preventDefault();
                      showSearchResults = true;
                      activeSearchIndex = event.key === 'ArrowDown'
                        ? (activeSearchIndex + 1) % currentResults.length
                        : (activeSearchIndex <= 0 ? currentResults.length - 1 : activeSearchIndex - 1);
                      requestAnimationFrame(() => {
                        document.getElementById(`mm-component-search-result-${activeSearchIndex}`)?.scrollIntoView({ block: 'nearest' });
                      });
                    } else if (event.key === 'Enter' && showSearchResults && activeSearchIndex >= 0 && currentResults[activeSearchIndex]) {
                      event.preventDefault();
                      selectSearchResult(currentResults[activeSearchIndex]);
                    }
                  },
                  onblur: () => {
                    setTimeout(() => {
                      showSearchResults = false;
                      activeSearchIndex = -1;
                      m.redraw();
                    }, 180);
                  },
                }),
                showSearchResults &&
                  results.length > 0 &&
                  m(
                    '.mm-search-results',
                    { id: 'mm-component-search-results', role: 'listbox' },
                    results.map((entry, index) =>
                      m(
                        '.mm-search-result',
                        {
                          id: `mm-component-search-result-${index}`,
                          role: 'option',
                          'aria-selected': index === activeSearchIndex ? 'true' : 'false',
                          onmousedown: (e: MouseEvent) => e.preventDefault(),
                          onclick: () => selectSearchResult(entry),
                        },
                        [m('span.mm-search-result-title', entry.title), m('span.mm-search-result-page', entry.page)]
                      )
                    )
                  ),
              ]),
            ]),

            // ── Grouped navigation ────────────────────────────────────
            // Each group is ONE li so the array structure never changes
            ...NAV_GROUPS.map((group) => {
              const groupPages = pages().filter((d) => d.group === group.id);
              if (groupPages.length === 0) return null;
              const isOpen = openGroups.has(group.id);

              return m('li.mm-nav-group', [
                m(
                  'button.mm-nav-group-header[type=button]',
                  {
                    onclick: () => {
                      if (isOpen) openGroups.delete(group.id);
                      else openGroups.add(group.id);
                    },
                  },
                  [
                    m('i.material-icons', group.icon),
                    m('span', group.label),
                    m('i.material-icons.mm-nav-group-arrow', isOpen ? 'expand_less' : 'expand_more'),
                  ]
                ),
                m(
                  `ul.mm-nav-items${isOpen ? '' : '.mm-nav-items--hidden'}`,
                  groupPages.map((d) =>
                    m(
                      `a.mm-nav-item${isActive(d.route) ? '.mm-nav-item--active' : ''}`,
                      {
                        href: `#!${d.route}`,
                        onclick: () => {
                          if (!isDesktop) sidenavOpen = false;
                        },
                      },
                      [d.icon && m('i.material-icons', d.icon), m('span', d.title)]
                    )
                  )
                ),
              ]);
            }),

            m('li.mm-theme-toggle-li', [m(ThemeToggle)]),
          ]
        ),

        // ── Main content ────────────────────────────────────────────────
        m(`main.mm-content${isDesktop && sidenavOpen ? '.mm-content--desktop' : ''}`, [
          m(
            `button.mm-hamburger${sidenavOpen ? '.mm-hamburger--hidden' : ''}[type=button]`,
            {
              'aria-label': 'Open navigation',
              'aria-hidden': sidenavOpen ? 'true' : 'false',
              tabindex: sidenavOpen ? -1 : 0,
              title: 'Open navigation',
              oncreate: ({ dom }) => {
                hamburgerElement = dom as HTMLButtonElement;
              },
              onclick: () => {
                sidenavOpen = true;
                m.redraw.sync();
                focusNavigation();
              },
            },
            m('i.material-icons', 'menu')
          ),
          vnode.children,
        ]),
      ]);
    },
  };
};
