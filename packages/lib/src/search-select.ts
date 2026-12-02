import m, { type Component } from 'mithril';
import {
  type AsyncComboboxState,
  createSelectionInteraction,
  getComboboxOptionId,
  getComboboxViewState,
  rejectAsyncComboboxRequest,
  resolveAsyncComboboxRequest,
  setNativeSearchSuggestions,
  startAsyncComboboxRequest,
} from './combobox';
import { MaterialIcon } from './material-icon';
import type { InputOption } from './option';
import type { SelectAttrs } from './select';
import { getDropdownStyles, sortOptions, uniqueId } from './utils';
import { createControllableFieldState } from './controllable-field';

const SelectedChip = <T extends string | number>({
  option,
  onRemove,
}: {
  option: InputOption<T>;
  onRemove: (id: T) => void;
}) =>
  m('.chip', [
    option.label || option.id.toString(),
    m(MaterialIcon, {
      name: 'close',
      className: 'close',
      onclick: (e: Event) => {
        e.stopPropagation();
        onRemove(option.id);
      },
    }),
  ]);

const DropdownOption = <T extends string | number>({
  option,
  index,
  optionId,
  selectedIds,
  isFocused,
  onToggle,
  onMouseOver,
  showCheckbox,
}: {
  option: InputOption<T>;
  index: number;
  optionId: string;
  selectedIds: T[];
  isFocused: boolean;
  onToggle: (option: InputOption<T>) => void;
  onMouseOver: (index: number) => void;
  showCheckbox: boolean;
}) => {
  const optionLabel = option.label || option.id.toString();

  return m(
    'li',
    {
      id: optionId,
      role: 'option',
      'aria-selected': selectedIds.includes(option.id) ? 'true' : 'false',
      class: `${option.disabled ? 'disabled' : ''} ${selectedIds.includes(option.id) ? 'selected' : ''} ${
        isFocused ? 'active' : ''
      }`.trim(),
      onclick: !showCheckbox && !option.disabled ? () => onToggle(option) : undefined,
      onmouseover: () => {
        if (!option.disabled) {
          onMouseOver(index);
        }
      },
    },
    m(
      'label',
      {
        class: `search-select-option-label${showCheckbox ? ' mm-checkbox' : ''}`,
      },
      [
        showCheckbox &&
          m('input', {
            type: 'checkbox',
            className: 'mm-checkbox__input',
            checked: selectedIds.includes(option.id),
            disabled: option.disabled,
            onchange: (e: Event) => {
              e.stopPropagation();
              onToggle(option);
            },
          }),
        showCheckbox && m('span.mm-checkbox__box', { 'aria-hidden': 'true' }),
        m(
          'span',
          {
            class:
              [showCheckbox ? 'mm-checkbox__label' : '', option.img ? 'search-select-option-with-image' : '']
                .filter(Boolean).join(' ') || undefined,
          },
          [optionLabel, option.img && m('img.search-select-option-image', { src: option.img, alt: '' })]
        ),
      ]
    )
  );
};

// Internationalization interface for SearchSelect
export interface SearchSelectI18n {
  /** Text shown when no options match the search */
  noOptionsFound?: string;
  /** Text shown while async options are loading */
  loadingOptions?: string;
  /** Text shown when async option loading fails */
  loadingError?: string;
  /** Prefix for adding new option */
  addNewPrefix?: string;
  /** Message template for truncated results. Use {shown} and {total} placeholders */
  showingXofY?: string;
  /** Message shown when max selections reached. Use {max} placeholder */
  maxSelectionsReached?: string;
  /** Message shown when the maximum is one. Use {max} placeholder. Falls back to maxSelectionsReached if provided. */
  maxSelectionReached?: string;
}

// Extended SearchSelect attributes that inherit from SelectAttrs
export interface SearchSelectAttrs<T extends string | number> extends SelectAttrs<T> {
  /** Disable native text suggestions; defaults to true. Set false to restore them. */
  suppressNativeSuggestions?: boolean;
  /**
   * Select one option when false. SearchSelect defaults to multiple selection.
   * onchange continues to receive an array in either mode.
   */
  multiple?: boolean;
  /** Async options loader for remote/large data sets */
  loadOptions?: (query: string) => Promise<InputOption<T>[]>;
  /** Callback when user creates a new option: should return new ID */
  oncreateNewOption?: (term: string) => InputOption<T> | Promise<InputOption<T>>;
  /** Placeholder text for the search input, default 'Search options...' */
  searchPlaceholder?: string;
  /** When no options are left, displays this text, default 'No options found' */
  noOptionsFound?: string;
  /** Max height of the dropdown menu, default '400px', use 'none' to disable it */
  maxHeight?: string;
  /** Internationalization options */
  i18n?: SearchSelectI18n;
  /** Maximum number of options to display. When set, limits displayed options to improve performance with large datasets */
  maxDisplayedOptions?: number;
  /** Maximum number of options that can be selected. When max=1, checkboxes are hidden and behaves like single select */
  maxSelectedOptions?: number;
  /** Sort selected items: 'asc' (alphabetically A-Z), 'desc' (Z-A), 'none' (insertion order), or custom sort function */
  sortSelected?: 'asc' | 'desc' | 'none' | ((a: InputOption<T>, b: InputOption<T>) => number);
}

// Component state interface
interface SearchSelectState<T extends string | number> {
  id: string;
  listboxId: string;
  isOpen: boolean;
  searchTerm: string;
  inputRef: HTMLElement | null;
  dropdownRef: HTMLElement | null;
  focusedIndex: number;
  createdOptions: InputOption<T>[];
  asyncOptions: InputOption<T>[];
  selectedOptionCache: Map<T, InputOption<T>>;
  isLoading: boolean;
  loadError: string | null;
  latestRequestId: number;
  focusTriggerAfterSelection: boolean;
  highlightFirstMatch: boolean;
}

/**
 * Mithril Factory Component for Multi-Select Dropdown with search
 */
export const SearchSelect = <T extends string | number>(
  maybeVnode?: m.Vnode<
    SearchSelectAttrs<T>,
    {
      __searchSelectInstance?: Component<SearchSelectAttrs<T>, SearchSelectState<T>>;
    }
  >
): Component<SearchSelectAttrs<T>, SearchSelectState<T>> => {
  const cachedInstance = maybeVnode?.state?.__searchSelectInstance;
  if (cachedInstance) {
    return cachedInstance;
  }

  // State initialization
  const state: SearchSelectState<T> = {
    id: '',
    listboxId: '',
    isOpen: false,
    searchTerm: '',
    inputRef: null,
    dropdownRef: null,
    focusedIndex: -1,
    createdOptions: [],
    asyncOptions: [],
    selectedOptionCache: new Map(),
    isLoading: false,
    loadError: null,
    latestRequestId: 0,
    focusTriggerAfterSelection: false,
    highlightFirstMatch: false,
  };

  const updateAsyncState = (nextState: AsyncComboboxState<InputOption<T>>) => {
    state.asyncOptions = nextState.options;
    state.isLoading = nextState.isLoading;
    state.loadError = nextState.error;
    state.latestRequestId = nextState.latestRequestId;
  };

  const readAsyncState = (): AsyncComboboxState<InputOption<T>> => ({
    options: state.asyncOptions,
    isLoading: state.isLoading,
    error: state.loadError,
    latestRequestId: state.latestRequestId,
  });

  const valueState = createControllableFieldState<SearchSelectAttrs<T>, T[]>({
    controlled: (attrs) => attrs.checkedId !== undefined && typeof attrs.onchange === 'function',
    value: (attrs) =>
      attrs.checkedId === undefined ? [] : Array.isArray(attrs.checkedId) ? attrs.checkedId : [attrs.checkedId],
    defaultValue: (attrs) =>
      attrs.defaultCheckedId === undefined
        ? []
        : Array.isArray(attrs.defaultCheckedId)
          ? attrs.defaultCheckedId
          : [attrs.defaultCheckedId],
    fallback: () => [],
  });
  const interaction = createSelectionInteraction<T>();

  const componentId = uniqueId();
  const searchInputId = `${componentId}-search`;

  // Handle click outside
  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as Node;
    if (state.dropdownRef?.contains(target)) {
      // Click inside dropdown, do nothing
      return;
    }
    if (state.inputRef?.contains(target)) {
      // Click on trigger handled by onclick event
      return;
    } else {
      // Click outside, close dropdown
      state.isOpen = false;
    }
    m.redraw();
  };

  // Handle keyboard navigation through shared combobox primitive.
  const handleKeyDown = (e: KeyboardEvent, options: InputOption<T>[], includeActionRow: boolean) => {
    const result = interaction.keyboard({
      key: e.key,
      isOpen: state.isOpen,
      focusedIndex: state.focusedIndex,
      options,
      includeActionRow,
    });

    if (result.preventDefault) {
      e.preventDefault();
    }

    if (result.action === 'close' && state.isOpen) {
      state.focusTriggerAfterSelection = true;
    }
    state.isOpen = result.isOpen;
    state.focusedIndex = result.focusedIndex;
    return result.action;
  };

  const loadAsyncOptions = async (attrs: SearchSelectAttrs<T>, query: string) => {
    if (!attrs.loadOptions) {
      return;
    }

    const started = startAsyncComboboxRequest(readAsyncState());
    updateAsyncState(started.nextState);
    m.redraw();

    try {
      const loadedOptions = await attrs.loadOptions(query);
      const resolved = resolveAsyncComboboxRequest(readAsyncState(), started.requestId, loadedOptions);
      updateAsyncState(resolved);
      if (started.requestId !== state.latestRequestId) {
        return;
      }
      if (state.focusedIndex >= loadedOptions.length) {
        state.focusedIndex = -1;
      }
    } catch (error) {
      const rejected = rejectAsyncComboboxRequest(
        readAsyncState(),
        started.requestId,
        error instanceof Error ? error.message : 'Unable to load options'
      );
      updateAsyncState(rejected);
      if (started.requestId !== state.latestRequestId) {
        return;
      }
      state.focusedIndex = -1;
    } finally {
      m.redraw();
    }
  };

  // Create new option and add to state
  const createAndSelectOption = async (attrs: SearchSelectAttrs<T>) => {
    if (!attrs.oncreateNewOption || !state.searchTerm) return;

    const newOption = await attrs.oncreateNewOption(state.searchTerm);

    // Store the created option internally
    state.createdOptions.push(newOption);

    // Select the new option
    toggleOption(newOption, attrs);
  };

  // Toggle option selection
  const toggleOption = (option: InputOption<T>, attrs: SearchSelectAttrs<T>) => {
    const result = interaction.selection({
      type: 'toggle',
      selectedIds: valueState.current(attrs),
      option,
      mode: attrs.multiple === false ? 'single' : 'multiple',
      maxSelected: attrs.maxSelectedOptions,
    });
    if (!result.accepted) return;

    valueState.update(attrs, result.selectedIds);
    if (result.close && state.isOpen) {
      state.isOpen = false;
      state.focusTriggerAfterSelection = true;
    }

    state.searchTerm = '';
    state.focusedIndex = -1;

    // Call onchange if provided
    if (attrs.onchange) {
      attrs.onchange(result.selectedIds);
    }
  };

  // Remove a selected option
  const removeOption = (optionId: T, attrs: SearchSelectAttrs<T>) => {
    const result = interaction.selection({
      type: 'remove',
      selectedIds: valueState.current(attrs),
      id: optionId,
    });
    valueState.update(attrs, result.selectedIds);

    // Call onchange if provided
    if (attrs.onchange) {
      attrs.onchange(result.selectedIds);
    }
  };

  const componentInstance: Component<SearchSelectAttrs<T>, SearchSelectState<T>> = {
    oninit: ({ attrs }) => {
      state.id = attrs.id || uniqueId();
      state.listboxId = `${state.id}-listbox`;

      valueState.sync(attrs);
    },
    oncreate() {
      document.addEventListener('click', handleClickOutside);
    },
    onupdate() {
      if (state.focusTriggerAfterSelection && state.inputRef) {
        state.focusTriggerAfterSelection = false;
        state.inputRef.focus();
      }
    },
    onremove() {
      document.removeEventListener('click', handleClickOutside);
    },
    view({ attrs }) {
      valueState.sync(attrs);
      // Get selected IDs from props or internal state
      const selectedIds = valueState.current(attrs);

      const {
        options = [],
        loadOptions,
        oncreateNewOption,
        className = 'col s12',
        placeholder,
        searchPlaceholder = 'Search options...',
        noOptionsFound = 'No options found',
        label,
        i18n = {},
        maxDisplayedOptions,
        maxSelectedOptions,
        maxHeight,
        multiple = true,
      } = attrs;

      // Use i18n values if provided, otherwise use defaults
      const texts = {
        noOptionsFound: i18n.noOptionsFound || noOptionsFound,
        loadingOptions: i18n.loadingOptions || 'Loading options...',
        loadingError: i18n.loadingError || 'Unable to load options',
        addNewPrefix: i18n.addNewPrefix || '+',
        showingXofY: i18n.showingXofY || 'Showing {shown} of {total} options',
        maxSelectionsReached:
          maxSelectedOptions === 1
            ? i18n.maxSelectionReached || i18n.maxSelectionsReached || 'You can select only {max} option'
            : i18n.maxSelectionsReached || 'You can select only {max} options',
      };

      // Check if max selections is reached
      const isMaxSelectionsReached =
        multiple && maxSelectedOptions && selectedIds.length >= maxSelectedOptions;

      // In async mode, the active list is sourced remotely.
      const sourceOptions = loadOptions ? state.asyncOptions : options;

      // Merge active options with internally created options
      const allOptions = [...sourceOptions, ...state.createdOptions];

      // Keep selected label lookups stable across static, async, and created sets.
      const lookupOptions = [...options, ...state.asyncOptions, ...state.createdOptions];

      // Async result sets are replaced per query, so retain option objects for selected IDs.
      lookupOptions.forEach((option) => {
        if (selectedIds.includes(option.id)) {
          state.selectedOptionCache.set(option.id, option);
        }
      });
      state.selectedOptionCache.forEach((_option, id) => {
        if (!selectedIds.includes(id)) {
          state.selectedOptionCache.delete(id);
        }
      });

      // Get selected options for display independently from the active search results.
      const selectedOptionsUnsorted = Array.from(state.selectedOptionCache.values());
      const selectedOptions = sortOptions(selectedOptionsUnsorted, attrs.sortSelected);

      // Safely filter options
      const filterOptions = () => allOptions.filter(
        (option) =>
          (option.label || option.id.toString()).toLowerCase().includes((state.searchTerm || '').toLowerCase()) &&
          (multiple === false || !selectedIds.includes(option.id))
      );

      // Apply display limit if configured
      const filteredOptions = filterOptions();
      const totalFilteredCount = filteredOptions.length;
      const displayedOptions = maxDisplayedOptions ? filteredOptions.slice(0, maxDisplayedOptions) : filteredOptions;
      const isTruncated = maxDisplayedOptions && totalFilteredCount > maxDisplayedOptions;
      const groupedOptions: Array<{
        group?: string;
        entries: Array<{ option: InputOption<T>; index: number }>;
      }> = [];
      displayedOptions.forEach((option, index) => {
        const group = option.group || undefined;
        const previousGroup = groupedOptions[groupedOptions.length - 1];
        if (previousGroup && previousGroup.group === group) {
          previousGroup.entries.push({ option, index });
        } else {
          groupedOptions.push({ group, entries: [{ option, index }] });
        }
      });

      // Check if we should show the "add new option" element
      const canAddNew = (options: InputOption<T>[]) =>
        !!oncreateNewOption && !!state.searchTerm &&
        !options.some((o) => (o.label || o.id.toString()).toLowerCase() === state.searchTerm.toLowerCase());
      const showAddNew = canAddNew(displayedOptions);

      // While typing, keep the first enabled match active so Enter's target is visible.
      if (!state.isOpen || !state.searchTerm) {
        state.highlightFirstMatch = false;
      }
      if (state.highlightFirstMatch) {
        state.focusedIndex = displayedOptions.findIndex((option) => !option.disabled);
      }

      const activeDescendantId =
        state.isOpen && state.focusedIndex >= 0 && state.focusedIndex < displayedOptions.length
          ? getComboboxOptionId(state.id, state.focusedIndex)
          : undefined;
      const viewState = getComboboxViewState({
        isLoading: state.isLoading,
        error: state.loadError,
        optionCount: displayedOptions.length,
      });

      // Render the dropdown
      return m('.input-field.multi-select-dropdown', { className }, [
        m(
          '.chips.chips-initial.chips-container',
          {
            oncreate: ({ dom }) => {
              state.inputRef = dom as HTMLElement;
            },
            onclick: (e: Event) => {
              // Let the click bubble so other open selects/dropdowns can close themselves
              e.preventDefault();
              const wasOpen = state.isOpen;
              state.isOpen = !state.isOpen;
              if (!wasOpen && state.isOpen && loadOptions) {
                void loadAsyncOptions(attrs, state.searchTerm);
              }
              // console.log('SearchSelect state changed to', state.isOpen); // Debug log
            },
            onkeydown: async (e: KeyboardEvent) => {
              if (e.target !== e.currentTarget) {
                return;
              }
              if (e.key === 'Tab') {
                state.isOpen = false;
                state.focusedIndex = -1;
                return;
              }
              const action = handleKeyDown(e, displayedOptions, !!showAddNew);
              if (action === 'open' && loadOptions) {
                await loadAsyncOptions(attrs, state.searchTerm);
                return;
              }
              if (action === 'selectAction' && oncreateNewOption) {
                await createAndSelectOption(attrs);
              }
              if (action === 'selectFocused' && state.focusedIndex < displayedOptions.length) {
                toggleOption(displayedOptions[state.focusedIndex], attrs);
              }
            },
            class: 'chips chips-container mm-layout-row mm-layout-row--wrap mm-layout-row--align-end',
            role: state.isOpen ? undefined : 'combobox',
            tabindex: state.isOpen ? -1 : 0,
            'aria-expanded': state.isOpen ? undefined : 'false',
            'aria-haspopup': state.isOpen ? undefined : 'listbox',
            'aria-controls': state.isOpen ? undefined : state.listboxId,
            'aria-labelledby': !state.isOpen && label ? `${state.id}-label` : undefined,
            'aria-label': !state.isOpen && !label ? placeholder || searchPlaceholder : undefined,
            style: {
              cursor: 'pointer',
              position: 'relative',
            },
          },
          [
            // TODO FIXME Add to existing input
            // Hidden input for label association and accessibility
            m('input', {
              type: 'text',
              id: state.id,
              value: selectedOptions.map((o) => o.label || o.id.toString()).join(', '),
              readonly: true,
              class: 'sr-only',
              style: {
                position: 'absolute',
                width: '1px',
                height: '1px',
                margin: '-1px',
                padding: 0,
                border: 0,
                overflow: 'hidden',
                clip: 'rect(0 0 0 0)',
                clipPath: 'inset(50%)',
                whiteSpace: 'nowrap',
              },
            }),

            // Selected Options (chips)
            multiple === false
              ? !state.isOpen &&
                selectedOptions[0] &&
                m('span.search-select-single-value', selectedOptions[0].label || selectedOptions[0].id.toString())
              : selectedOptions.map((option) =>
                  SelectedChip({
                    option: option as InputOption<T>,
                    onRemove: (id: T) => removeOption(id, attrs),
                  })
                ),

            // Placeholder when no options selected
            !state.isOpen &&
              selectedOptions.length === 0 &&
              placeholder &&
              m(
                'span.placeholder',
                {
                  class: 'mm-layout-grow',
                  style: {
                    color: 'var(--mm-text-hint, #9e9e9e)',
                    padding: '8px 0',
                  },
                },
                placeholder
              ),

            state.isOpen &&
              m('input.search-select-input.mm-layout-grow', {
                type: 'text',
                id: searchInputId,
                placeholder: searchPlaceholder,
                value: state.searchTerm || '',
                oncreate: ({ dom }) => {
                  setNativeSearchSuggestions(dom as HTMLInputElement, attrs.suppressNativeSuggestions === false);
                  (dom as HTMLInputElement).focus();
                },
                onupdate: ({ dom }) => {
                  setNativeSearchSuggestions(dom as HTMLInputElement, attrs.suppressNativeSuggestions === false);
                },
                onclick: (e: MouseEvent) => {
                  e.stopPropagation();
                },
                oninput: (e: InputEvent) => {
                  state.searchTerm = (e.target as HTMLInputElement).value;
                  state.focusedIndex = -1;
                  state.highlightFirstMatch = !!state.searchTerm;
                  if (loadOptions) {
                    void loadAsyncOptions(attrs, state.searchTerm);
                  }
                },
                onkeydown: async (e: KeyboardEvent) => {
                  if (e.isComposing || e.keyCode === 229) return;
                  if (e.key === 'Tab') {
                    state.isOpen = false;
                    state.focusedIndex = -1;
                    return;
                  }
                  if (!['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) return;
                  const filtered = filterOptions();
                  const keyboardOptions = maxDisplayedOptions ? filtered.slice(0, maxDisplayedOptions) : filtered;
                  const keyboardAddNew = canAddNew(keyboardOptions);
                  if (e.key === 'Enter' && state.focusedIndex < 0 && state.searchTerm) {
                    // Enter after typing selects the first enabled match without arrowing to it first.
                    const firstMatch = keyboardOptions.find((option) => !option.disabled);
                    e.preventDefault();
                    e.stopPropagation();
                    if (firstMatch) {
                      toggleOption(firstMatch, attrs);
                    } else if (keyboardAddNew) {
                      await createAndSelectOption(attrs);
                    }
                    return;
                  }
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    state.highlightFirstMatch = false;
                  }
                  const action = handleKeyDown(e, keyboardOptions, keyboardAddNew);
                  if (e.defaultPrevented) {
                    e.stopPropagation();
                  }
                  if (action === 'open' && loadOptions) {
                    await loadAsyncOptions(attrs, state.searchTerm);
                  } else if (action === 'selectAction' && oncreateNewOption) {
                    await createAndSelectOption(attrs);
                  } else if (action === 'selectFocused' && state.focusedIndex < keyboardOptions.length) {
                    toggleOption(keyboardOptions[state.focusedIndex], attrs);
                  }
                },
                role: 'combobox',
                'aria-label': label || searchPlaceholder,
                'aria-expanded': 'true',
                'aria-haspopup': 'listbox',
                'aria-autocomplete': 'list',
                'aria-controls': state.listboxId,
                'aria-activedescendant': activeDescendantId,
              }),
            state.isOpen &&
              loadOptions &&
              m(
                'span.search-select-loading-indicator',
                {
                  class: state.isLoading ? 'is-active' : '',
                  role: 'status',
                  'aria-live': 'polite',
                  'aria-hidden': state.isLoading ? 'false' : 'true',
                },
                [
                  m('span.search-select-spinner', { 'aria-hidden': 'true' }),
                  m('span.search-select-loading-text', texts.loadingOptions),
                ]
              ),

            // Spacer to push caret to the right
            !state.isOpen && m('span.spacer.mm-layout-grow'),

            m(MaterialIcon, {
              name: 'caret',
              direction: state.isOpen ? 'up' : 'down',
              class: 'caret mm-layout-ml-auto',
              style: { cursor: 'pointer' },
            }),
          ]
        ),
        // Label
        label &&
          m(
            'label',
            {
              for: state.id,
              id: `${state.id}-label`,
              class: state.isOpen || placeholder || selectedOptions.length > 0 ? 'active' : '',
            },
            label
          ),
        // Dropdown Menu
        state.isOpen &&
          m(
            'ul.dropdown-content.select-dropdown',
            {
              id: state.listboxId,
              role: 'listbox',
              oncreate: ({ dom }) => {
                state.dropdownRef = dom as HTMLElement;
              },
              onremove: () => {
                state.dropdownRef = null;
              },
              style: {
                ...getDropdownStyles(state.inputRef),
                left: state.inputRef ? `${state.inputRef.offsetLeft}px` : '0',
                minWidth: 0,
                ...(maxHeight ? { maxHeight } : {}),
              },
            },
            [
              // Async loading error
              ...(viewState === 'error' && state.loadError
                ? [
                    m(
                      'li.search-select-error-info',
                      { role: 'status', 'aria-live': 'assertive' },
                      `${texts.loadingError}: ${state.loadError}`
                    ),
                  ]
                : []),

              // No options found message or list of options
              ...(viewState === 'empty' && !showAddNew ? [m('li.search-select-no-options', texts.noOptionsFound)] : []),

              // Truncation message
              ...(isTruncated
                ? [
                    m(
                      'li.search-select-truncation-info',
                      {
                        style: {
                          fontStyle: 'italic',
                          color: 'var(--mm-text-hint, #9e9e9e)',
                          padding: '8px 16px',
                          cursor: 'default',
                        },
                      },
                      texts.showingXofY
                        .replace('{shown}', displayedOptions.length.toString())
                        .replace('{total}', totalFilteredCount.toString())
                    ),
                  ]
                : []),

              // Max selections reached message
              ...(isMaxSelectionsReached
                ? [
                    m(
                      'li.search-select-max-info',
                      { role: 'status' },
                      texts.maxSelectionsReached.replace('{max}', maxSelectedOptions?.toString())
                    ),
                  ]
                : []),

              // Add new option item
              ...(showAddNew
                ? [
                    m(
                      'li',
                      {
                        id: `${state.listboxId}-action`,
                        role: 'option',
                        'aria-selected': 'false',
                        onclick: async () => {
                          await createAndSelectOption(attrs);
                        },
                        class: state.focusedIndex === displayedOptions.length ? 'active' : '',
                        onmouseover: () => {
                          state.focusedIndex = displayedOptions.length;
                        },
                      },
                      [m('span', `${texts.addNewPrefix} "${state.searchTerm}"`)]
                    ),
                  ]
                : []),

              // List of filtered options
              ...groupedOptions.map(({ group, entries }, groupIndex) => {
                const renderedOptions = entries.map(({ option, index }) =>
                  DropdownOption({
                    option,
                    index,
                    optionId: getComboboxOptionId(state.id, index),
                    selectedIds,
                    isFocused: state.focusedIndex === index,
                    onToggle: (opt) => toggleOption(opt, attrs),
                    onMouseOver: (idx) => {
                      state.highlightFirstMatch = false;
                      state.focusedIndex = idx;
                    },
                    showCheckbox: multiple !== false && maxSelectedOptions !== 1,
                  })
                );
                if (!group) {
                  return renderedOptions;
                }

                const headingId = `${state.listboxId}-group-${groupIndex}`;
                return m(
                  'li.search-select-option-group.optgroup',
                  { role: 'group', 'aria-labelledby': headingId },
                  [
                    m('span.optgroup-label', { id: headingId }, group),
                    m('ul[role=presentation]', renderedOptions),
                  ]
                );
              }),
            ]
          ),
      ]);
    },
  };

  if (maybeVnode?.state) {
    maybeVnode.state.__searchSelectInstance = componentInstance;
  }

  return componentInstance;
};
