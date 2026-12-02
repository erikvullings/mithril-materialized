import m, { FactoryComponent } from 'mithril';
import { uniqueId, omitKey } from './utils';
import { InputAttrs } from './input-options';
import { Label, HelperText } from './label';
import { createControllableFieldState } from './controllable-field';
import { Icon } from './icon';
import { setNativeSearchSuggestions } from './combobox';

export interface AutoCompleteAttrs extends InputAttrs<string> {
  /** The data object defining the autocomplete options */
  data?: Record<string, string | null>;
  /** Limit of how many options are shown. Default: Infinity */
  limit?: number;
  /** Minimum length of input before autocomplete shows. Default: 1 */
  minLength?: number;
  /** Function called when an option is selected */
  onAutocomplete?: (value: string) => void;
}

/** Component to auto complete your text input - Pure Mithril implementation */
export const Autocomplete: FactoryComponent<AutoCompleteAttrs> = () => {
  const state = {
    id: uniqueId(),
    isActive: false,
    isOpen: false,
    suggestions: [] as Array<{ key: string; value: string | null }>,
    selectedIndex: -1,
    inputElement: null as HTMLInputElement | null,
    rootRef: null as HTMLElement | null,
  };

  const valueState = createControllableFieldState<AutoCompleteAttrs, string>({
    controlled: (attrs) =>
      'value' in attrs && typeof attrs.value !== 'undefined' && typeof attrs.oninput === 'function',
    value: (attrs) => attrs.value,
    defaultValue: (attrs) => attrs.defaultValue,
    fallback: () => '',
  });

  const filterSuggestions = (input: string, data: Record<string, string | null>, limit: number, minLength: number) => {
    if (!input || input.length < minLength) {
      return [];
    }

    const filtered = Object.entries(data || {})
      .filter(([key]) => key.toLowerCase().includes(input.toLowerCase()))
      .map(([key, value]) => ({ key, value }))
      .slice(0, limit);

    return filtered;
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query) {
      return text;
    }

    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const nodes: Array<string | m.Vnode<any, any>> = [];

    let start = 0;
    let index = lowerText.indexOf(lowerQuery, start);

    while (index !== -1) {
      if (index > start) {
        nodes.push(text.slice(start, index));
      }

      nodes.push(m('span.highlight', text.slice(index, index + query.length)));
      start = index + query.length;
      index = lowerText.indexOf(lowerQuery, start);
    }

    if (start < text.length) {
      nodes.push(text.slice(start));
    }

    return nodes.length > 0 ? nodes : text;
  };

  const selectSuggestion = (suggestion: { key: string; value: string | null }, attrs: AutoCompleteAttrs) => {
    valueState.update(attrs, suggestion.key);

    state.isOpen = false;
    state.selectedIndex = -1;

    if (attrs.oninput) {
      attrs.oninput(suggestion.key);
    }
    if (attrs.onchange) {
      attrs.onchange(suggestion.key);
    }
    if (attrs.onAutocomplete) {
      attrs.onAutocomplete(suggestion.key);
    }
  };

  const handleKeydown = (e: KeyboardEvent, attrs: AutoCompleteAttrs) => {
    if (!state.isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        state.selectedIndex = Math.min(state.selectedIndex + 1, state.suggestions.length - 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        state.selectedIndex = Math.max(state.selectedIndex - 1, -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (state.selectedIndex >= 0 && state.suggestions[state.selectedIndex]) {
          state.isOpen = false;
          selectSuggestion(state.suggestions[state.selectedIndex], attrs);
        }
        break;
      case 'Escape':
        e.preventDefault();
        state.isOpen = false;
        state.selectedIndex = -1;
        break;
    }
  };

  const closeDropdown = (e: Event) => {
    const target = e.target as Node;

    // Close if clicking outside this autocomplete (its dropdown is rendered inside the wrapper)
    if (!state.rootRef?.contains(target)) {
      state.isOpen = false;
      state.selectedIndex = -1;
    }
    m.redraw();
  };

  const getDropdownStyles = () => {
    if (!state.inputElement) {
      return {
        display: 'block',
        width: '100%',
        height: `${state.suggestions.length * 50}px`,
        transformOrigin: '0px 0px',
        opacity: state.isOpen ? 1 : 0,
        transform: 'scaleX(1) scaleY(1)',
      };
    }

    const rect = state.inputElement.getBoundingClientRect();
    const inputWidth = rect.width;

    return {
      display: 'block',
      width: `${inputWidth}px`,
      height: `${state.suggestions.length * 50}px`,
      transformOrigin: '0px 0px',
      opacity: state.isOpen ? 1 : 0,
      transform: 'scaleX(1) scaleY(1)',
      position: 'absolute',
      top: '100%',
      left: '0',
      zIndex: 1000,
    };
  };

  return {
    oninit: ({ attrs }) => {
      valueState.sync(attrs);
      document.addEventListener('click', closeDropdown);
    },

    oncreate: ({ dom }) => {
      state.rootRef = dom as HTMLElement;
    },

    onupdate: ({ dom }) => {
      state.rootRef = dom as HTMLElement;
    },

    onremove: () => {
      state.rootRef = null;
      document.removeEventListener('click', closeDropdown);
    },

    view: ({ attrs }) => {
      const id = attrs.id || state.id;
      const {
        label,
        helperText,
        onchange,
        newRow,
        className = 'col s12',
        style,
        iconName,
        isMandatory,
        data = {},
        limit = Infinity,
        minLength = 1,
        suppressNativeSuggestions = true,
        ...params
      } = attrs;

      valueState.sync(attrs);
      const controlled = valueState.controlled(attrs);
      const currentValue = valueState.current(attrs);
      const cn = newRow ? className + ' clear' : className;

      // Update suggestions when input changes
      state.suggestions = filterSuggestions(currentValue, data, limit, minLength);

      // Check if there's a perfect match (exact key match, case-insensitive)
      const hasExactMatch =
        currentValue.length >= minLength &&
        Object.keys(data).some((key) => key.toLowerCase() === currentValue.toLowerCase());

      // Only open dropdown if there are suggestions and no perfect match
      state.isOpen = state.suggestions.length > 0 && currentValue.length >= minLength && !hasExactMatch;

      return m(
        '.input-field.autocomplete-wrapper',
        {
          className: cn,
          style,
        },
        [
          iconName ? m(Icon, { iconName, className: 'prefix' }) : '',
          m('input', {
            ...omitKey(params),
            className: 'autocomplete',
            type: 'text',
            tabindex: 0,
            id,
            value: currentValue,
            oncreate: (vnode) => {
              state.inputElement = vnode.dom as HTMLInputElement;
              setNativeSearchSuggestions(state.inputElement, !suppressNativeSuggestions);

              // Set initial value for uncontrolled mode
              if (!controlled && attrs.defaultValue) {
                (vnode.dom as HTMLInputElement).value = attrs.defaultValue;
              }
            },
            onupdate: ({ dom }) => {
              setNativeSearchSuggestions(dom as HTMLInputElement, !suppressNativeSuggestions);
            },
            oninput: (e: Event) => {
              const target = e.target as HTMLInputElement;
              const inputValue = target.value;
              state.selectedIndex = -1;

              valueState.update(attrs, inputValue);

              // Call oninput and onchange if provided
              if (attrs.oninput) {
                attrs.oninput(inputValue);
              }
              if (onchange) {
                onchange(inputValue);
              }
            },
            onkeydown: (e: KeyboardEvent) => {
              if (e.isComposing || e.keyCode === 229) return;
              handleKeydown(e, attrs);

              // Call original onkeydown if provided
              if (attrs.onkeydown) {
                attrs.onkeydown(e, currentValue);
              }
            },
            onfocus: () => {
              state.isActive = true;
              if (currentValue.length >= minLength) {
                // Check for perfect match on focus too
                const hasExactMatch = Object.keys(data).some((key) => key.toLowerCase() === currentValue.toLowerCase());
                state.isOpen = state.suggestions.length > 0 && !hasExactMatch;
              }
            },
            onblur: (e: FocusEvent) => {
              state.isActive = false;
              if (!e.relatedTarget || !(e.relatedTarget as Element).closest('.autocomplete-content')) {
                state.isOpen = false;
                state.selectedIndex = -1;
              }
            },
          }),

          // Autocomplete dropdown
          state.isOpen &&
            m(
              'ul.autocomplete-content.dropdown-content',
              {
                style: getDropdownStyles(),
              },
              state.suggestions.map((suggestion, index) =>
                m(
                  'li',
                  {
                    key: suggestion.key,
                    class: state.selectedIndex === index ? 'active' : '',
                    onclick: (e: Event) => {
                      e.preventDefault();
                      e.stopPropagation();
                      selectSuggestion(suggestion, attrs);
                    },
                    onmouseover: () => {
                      state.selectedIndex = index;
                    },
                  },
                  [
                    // Check if value contains image URL or icon
                    suggestion.value && suggestion.value.includes('http')
                      ? m('img', {
                          src: suggestion.value,
                          class: 'right circle',
                          onerror: (e: Event) => {
                            // Hide image if it fails to load
                            (e.target as HTMLElement).style.display = 'none';
                          },
                        })
                      : suggestion.value && suggestion.value.startsWith('icon:')
                        ? m(
                            'i.material-icons',
                            {
                              style: {
                                fontSize: '24px',
                                color: 'var(--md-grey-600)',
                              },
                            },
                            suggestion.value.replace('icon:', '')
                          )
                        : null,
                    m('span', suggestion.key ? highlightMatch(suggestion.key, currentValue) : ''),
                  ]
                )
              )
            ),
          m(Label, {
            label,
            id,
            isMandatory,
            isActive: state.isActive || currentValue.length > 0 || !!attrs.placeholder || !!attrs.value,
          }),
          m(HelperText, { helperText }),
        ]
      );
    },
  };
};
