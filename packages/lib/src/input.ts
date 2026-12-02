import m, { FactoryComponent, Attributes } from 'mithril';
import { uniqueId, omitKey } from './utils';
import { InputAttrs } from './input-options';
import { MaterialIcon } from './material-icon';
import { Icon } from './icon';
import { InputType } from './types';
import { DoubleRangeSlider, SingleRangeSlider } from './range-slider';
import { renderFieldChrome } from './utils';
import { createControllableFieldState } from './controllable-field';
import { setNativeSearchSuggestions } from './combobox';

const isReadonly = <T>(attrs: InputAttrs<T>): boolean => {
  const legacyReadonly = (attrs as InputAttrs<T> & { readonly?: boolean }).readonly;
  return Boolean(attrs.readOnly || legacyReadonly);
};

/** Character counter component that tracks text length against maxLength */
export const CharacterCounter: FactoryComponent<{ currentLength: number; maxLength: number; show: boolean }> = () => {
  return {
    view: ({ attrs }) => {
      const { currentLength, maxLength, show } = attrs;
      if (!show) return null;

      const isOverLimit = currentLength > maxLength;
      return m(
        'span.character-counter',
        {
          style: {
            color: isOverLimit ? '#F44336' : '#9e9e9e',
          },
        },
        `${currentLength}/${maxLength}`
      );
    },
  };
};

/** Create a TextArea */
export const TextArea: FactoryComponent<InputAttrs<string>> = () => {
  const state = {
    id: uniqueId(),
    currentLength: 0,
    hasInteracted: false,
    isValid: true,
    height: undefined as undefined | string,
    active: false,
    searchSuggestionsConfigured: false,
    textarea: undefined as undefined | HTMLTextAreaElement,
    hiddenDiv: undefined as undefined | HTMLDivElement,
  };

  let labelManager: { updateLabelState: () => void; cleanup: () => void } | null = null;
  const valueState = createControllableFieldState<InputAttrs<string>, string>({
    controlled: (attrs) =>
      attrs.value !== undefined && (attrs.oninput !== undefined || attrs.onchange !== undefined),
    value: (attrs) => attrs.value,
    defaultValue: (attrs) => attrs.defaultValue,
    fallback: () => '',
    nonInteractive: (attrs) => isReadonly(attrs) || attrs.disabled,
    warning: (attrs) =>
      attrs.value !== undefined
        ? `TextArea received 'value' prop without 'oninput' or 'onchange' handler. ` +
          `Use 'defaultValue' for uncontrolled components or add an event handler for controlled components.`
        : undefined,
  });

  const updateHeight = (textarea: HTMLTextAreaElement, hiddenDiv?: HTMLDivElement) => {
    if (!textarea || !hiddenDiv) return;

    // Copy font properties from textarea to hidden div
    const computedStyle = window.getComputedStyle(textarea);
    hiddenDiv.style.fontFamily = computedStyle.fontFamily;
    hiddenDiv.style.fontSize = computedStyle.fontSize;
    hiddenDiv.style.lineHeight = computedStyle.lineHeight;

    // Copy padding from textarea (important for accurate measurement)
    hiddenDiv.style.paddingTop = computedStyle.paddingTop;
    hiddenDiv.style.paddingRight = computedStyle.paddingRight;
    hiddenDiv.style.paddingBottom = computedStyle.paddingBottom;
    hiddenDiv.style.paddingLeft = computedStyle.paddingLeft;

    // Handle text wrapping
    if (textarea.getAttribute('wrap') === 'off') {
      hiddenDiv.style.overflowWrap = 'normal';
      hiddenDiv.style.whiteSpace = 'pre';
    } else {
      hiddenDiv.style.overflowWrap = 'break-word';
      hiddenDiv.style.whiteSpace = 'pre-wrap';
    }

    // Set content with extra newline for measurement
    hiddenDiv.textContent = textarea.value + '\n';
    const content = hiddenDiv.innerHTML.replace(/\n/g, '<br>');
    hiddenDiv.innerHTML = content;

    // Set width to match textarea
    if (textarea.offsetWidth > 0) {
      hiddenDiv.style.width = textarea.offsetWidth + 'px';
    } else {
      hiddenDiv.style.width = window.innerWidth / 2 + 'px';
    }

    // Get the original/natural height of the textarea
    const originalHeight = textarea.offsetHeight;
    const measuredHeight = hiddenDiv.offsetHeight;

    // Key logic: Only set custom height when content requires MORE space than original height
    // This matches the Materialize CSS reference behavior
    if (originalHeight <= measuredHeight) {
      state.height = measuredHeight + 'px';
    } else {
      // Single line content or content that fits in original height - let CSS handle it
      state.height = undefined;
    }
  };

  return {
    oninit: ({ attrs }) => {
      valueState.sync(attrs);
    },
    onremove: () => {
      if (labelManager) {
        labelManager.cleanup();
        labelManager = null;
      }
    },
    view: ({ attrs }) => {
      const {
        className = 'col s12',
        helperText,
        iconName,
        id = state.id,
        value,
        placeholder,
        isMandatory,
        label,
        maxLength,
        oninput,
        onchange,
        onkeydown,
        onkeypress,
        onkeyup,
        onblur,
        style,
        suppressNativeSuggestions,
        ...params
      } = attrs;

      valueState.sync(attrs);
      const controlled = valueState.controlled(attrs);
      const currentValue = valueState.current(attrs);

      return [
        // Hidden div for height measurement - positioned outside the input-field
        m('.hiddendiv', {
          style: {
            visibility: 'hidden',
            position: 'absolute',
            top: '0',
            left: '0',
            zIndex: '-1',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            overflowWrap: 'break-word',
          },
          oncreate: ({ dom }) => {
            const hiddenDiv = (state.hiddenDiv = dom as HTMLDivElement);
            if (state.textarea) {
              updateHeight(state.textarea, hiddenDiv);
            }
          },
          onupdate: ({ dom }) => {
            const hiddenDiv = (state.hiddenDiv = dom as HTMLDivElement);
            if (state.textarea) {
              updateHeight(state.textarea, hiddenDiv);
            }
          },
        }),
        m('.input-field', { className, style }, [
          iconName ? m(Icon, { iconName, className: 'prefix' }) : '',
          m('textarea.materialize-textarea', {
            ...omitKey(params),
            required: attrs.required || isMandatory || undefined,
            'aria-required': attrs.required || isMandatory ? 'true' : undefined,
            id,
            tabindex: 0,
            value: controlled ? currentValue : undefined,
            style: {
              height: state.height,
            },
            oncreate: ({ dom }) => {
              const textarea = (state.textarea = dom as HTMLTextAreaElement);
              if (suppressNativeSuggestions !== undefined) {
                setNativeSearchSuggestions(textarea, !suppressNativeSuggestions);
                state.searchSuggestionsConfigured = true;
              }

              // For uncontrolled mode, set initial value only
              if (!controlled && attrs.defaultValue !== undefined) {
                textarea.value = String(attrs.defaultValue);
              }

              // Update character count state for counter component
              if (maxLength) {
                state.currentLength = textarea.value.length;
              }

              // Calculate initial height after DOM is fully ready
              // Use requestAnimationFrame to ensure layout is complete
              if (state.hiddenDiv) {
                requestAnimationFrame(() => {
                  if (state.hiddenDiv) {
                    updateHeight(textarea, state.hiddenDiv);
                    m.redraw();
                  }
                });
              }
            },
            onupdate: ({ dom }) => {
              const textarea = dom as HTMLTextAreaElement;
              if (suppressNativeSuggestions !== undefined || state.searchSuggestionsConfigured) {
                setNativeSearchSuggestions(textarea, !suppressNativeSuggestions);
                state.searchSuggestionsConfigured = true;
              }

              // Recalculate and apply height
              if (state.hiddenDiv) {
                updateHeight(textarea, state.hiddenDiv);
              }

              if (state.height) {
                textarea.style.height = state.height;
              }
            },
            onfocus: () => {
              state.active = true;
            },
            oninput: (e: Event) => {
              state.active = true;
              state.hasInteracted = false;
              const target = e.target as HTMLTextAreaElement;

              // Height will be recalculated by hidden div on next update

              // Update character count
              if (maxLength) {
                state.currentLength = target.value.length;
                state.hasInteracted = target.value.length > 0;
              }

              valueState.update(attrs, target.value);

              // Call oninput handler
              if (oninput) {
                oninput(target.value);
              }
            },
            onblur: (e: FocusEvent) => {
              state.active = false;
              // const target = e.target as HTMLTextAreaElement;
              state.hasInteracted = true;

              // Call original onblur if provided
              if (onblur) {
                onblur(e);
              }

              if (onchange && state.textarea) {
                onchange(state.textarea.value);
              }
            },
            onkeyup: onkeyup
              ? (ev: KeyboardEvent) => {
                  onkeyup(ev, (ev.target as HTMLTextAreaElement).value);
                }
              : undefined,
            onkeydown: onkeydown
              ? (ev: KeyboardEvent) => {
                  onkeydown(ev, (ev.target as HTMLTextAreaElement).value);
                }
              : undefined,
            onkeypress: onkeypress
              ? (ev: KeyboardEvent) => {
                  onkeypress(ev, (ev.target as HTMLTextAreaElement).value);
                }
              : undefined,
          }),
          ...renderFieldChrome({
            label,
            id,
            isMandatory,
            isActive: currentValue || placeholder || state.active,
            initialValue: currentValue !== '',
            helperText,
            dataError: state.hasInteracted && attrs.dataError ? attrs.dataError : undefined,
            dataSuccess: state.hasInteracted && attrs.dataSuccess ? attrs.dataSuccess : undefined,
          }),
          maxLength
            ? m(CharacterCounter, {
                currentLength: state.currentLength,
                maxLength,
                show: state.currentLength > 0,
              })
            : undefined,
        ]),
      ];
    },
  };
};

/** Default component for all kinds of input fields. */
const InputField =
  <T>(type: InputType, defaultClass = ''): FactoryComponent<InputAttrs<T>> =>
  () => {
    const state = {
      id: uniqueId(),
      hasInteracted: false,
      isValid: true,
      active: false,
      inputElement: null as null | HTMLInputElement,
      searchSuggestionsConfigured: false,
      // Range-specific state
      isDragging: false,
      activeThumb: null as 'min' | 'max' | null,
    };

    const isNumeric = ['number', 'range'].includes(type);
    const isControlledInput = (attrs: InputAttrs<T>) =>
      'value' in attrs && typeof attrs.value !== 'undefined' && typeof attrs.oninput === 'function';
    const valueState = createControllableFieldState<InputAttrs<T>, T>({
      controlled: isControlledInput,
      value: (attrs) => attrs.value,
      defaultValue: (attrs) => attrs.defaultValue,
      fallback: (attrs) =>
        (isControlledInput(attrs) ? undefined : type === 'color' ? '#ff0000' : isNumeric ? 0 : '') as T,
      nonInteractive: (attrs) => isReadonly(attrs) || attrs.disabled,
      warning: (attrs) =>
        attrs.value !== undefined
          ? `${type} input with label '${attrs.label}' received 'value' prop without 'oninput' handler. ` +
            `Use 'defaultValue' for uncontrolled components or add an event handler for controlled components.`
          : undefined,
    });

    const getValue = (target: HTMLInputElement) => {
      const val = target.value as unknown as T;
      return (val ? (type === 'number' || type === 'range' ? +val : val) : val) as T;
    };

    const setValidity = (target: HTMLInputElement, validationResult: string | boolean) => {
      if (typeof validationResult === 'boolean') {
        target.setCustomValidity(validationResult ? '' : 'Custom validation failed');
      } else {
        target.setCustomValidity(validationResult);
      }
    };

    const focus = ({ autofocus }: InputAttrs<T>) =>
      autofocus ? (typeof autofocus === 'boolean' ? autofocus : autofocus()) : false;

    // const lengthUpdateHandler = () => {
    //   const length = state.inputElement?.value.length;
    //   if (length) {
    //     state.currentLength = length;
    //     state.hasInteracted = length > 0;
    //   }
    // };

    const clearInput = (
      oninput?: (value: any, maxValue?: any) => void,
      onchange?: (value: any, maxValue?: any) => void
    ) => {
      if (state.inputElement) {
        state.inputElement.value = '';
        state.inputElement.focus();
        state.active = false;
        // state.currentLength = 0;
        // state.hasInteracted = false;

        // Trigger oninput and onchange callbacks
        const value = getValue(state.inputElement);
        if (oninput) {
          oninput(value);
        }
        if (onchange) {
          onchange(value);
        }

        // Update validation state
        state.inputElement.classList.remove('valid', 'invalid');
        state.isValid = true;
        m.redraw();
      }
    };

    // Range slider helper functions
    // Range slider rendering functions are now in separate module

    return {
      oninit: ({ attrs }) => {
        valueState.sync(attrs);
      },
      view: ({ attrs }) => {
        const {
          className = 'col s12',
          dataError,
          dataSuccess,
          helperText,
          iconName,
          id = state.id,
          placeholder,
          isMandatory,
          label,
          maxLength,
          newRow,
          oninput,
          onchange,
          onkeydown,
          onkeypress,
          onkeyup,
          style,
          validate,
          canClear,
          hideSpinners,
          selectOnFocus,
          suppressNativeSuggestions,
          ...params
        } = attrs;

        // const attributes = toAttrs(params);
        const cn = [newRow ? 'clear' : '', defaultClass, className].filter(Boolean).join(' ').trim() || undefined;

        // Special rendering for minmax range sliders
        if (type === 'range' && (attrs.minmax || attrs.valueDisplay)) {
          return m(attrs.minmax ? DoubleRangeSlider : SingleRangeSlider, {
            ...omitKey(attrs),
            state,
            cn,
            style,
            iconName,
            id,
            label,
            isMandatory,
            helperText,
          });
        }
        valueState.sync(attrs);
        const controlled = valueState.controlled(attrs);
        const isNonInteractive = isReadonly(attrs) || attrs.disabled;

        const value = valueState.current(attrs);

        const isActive =
          state.active || state.inputElement?.value || value || placeholder || type === 'color' || type === 'range'
            ? true
            : false;
        const rangeType = type === 'range' && !attrs.minmax;
        // Only add validate class if input is interactive and validation is needed
        const shouldValidate = !isNonInteractive && (validate || type === 'email' || type === 'url' || isNumeric);
        const inputClass = [
          type === 'number' ? 'number-input' : '',
          type === 'range' && attrs.vertical ? 'range-slider vertical' : '',
          shouldValidate ? 'validate' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const stepNumberInput = (direction: 'up' | 'down') => {
          const input = state.inputElement;
          if (!input) return;

          if (direction === 'up') {
            input.stepUp();
          } else {
            input.stepDown();
          }

          input.dispatchEvent(new Event('input', { bubbles: true }));
        };

        return m('.input-field', { className: cn, style }, [
          iconName ? m(Icon, { iconName, className: 'prefix' }) : undefined,
          m('input', {
            class: inputClass || undefined,
            ...omitKey(params),
            required: attrs.required || isMandatory || undefined,
            'aria-required': attrs.required || isMandatory ? 'true' : undefined,
            type,
            tabindex: 0,
            id,
            placeholder,
            value: controlled ? value : undefined,
            style:
              type === 'range' && attrs.vertical
                ? {
                    height: attrs.height || '200px',
                    width: '6px',
                    writingMode: 'vertical-lr' as const,
                    direction: 'rtl' as const,
                  }
                : undefined,
            // attributes,
            oncreate: ({ dom }) => {
              const input = (state.inputElement = dom as HTMLInputElement);
              if (suppressNativeSuggestions !== undefined) {
                setNativeSearchSuggestions(input, !suppressNativeSuggestions);
                state.searchSuggestionsConfigured = true;
              }
              // For uncontrolled mode, set initial value only
              if (!controlled && attrs.defaultValue !== undefined) {
                input.value = String(attrs.defaultValue);
              }

              if (focus(attrs)) {
                input.focus();
                if (selectOnFocus) {
                  input.select();
                }
              }
            },
            onupdate: ({ dom }) => {
              if (suppressNativeSuggestions !== undefined || state.searchSuggestionsConfigured) {
                setNativeSearchSuggestions(dom as HTMLInputElement, !suppressNativeSuggestions);
                state.searchSuggestionsConfigured = true;
              }
            },
            onkeyup: onkeyup
              ? (ev: KeyboardEvent) => {
                  onkeyup(ev, getValue(ev.target as HTMLInputElement));
                }
              : undefined,
            onkeydown: onkeydown
              ? (ev: KeyboardEvent) => {
                  onkeydown(ev, getValue(ev.target as HTMLInputElement));
                }
              : undefined,
            onkeypress: onkeypress
              ? (ev: KeyboardEvent) => {
                  onkeypress(ev, getValue(ev.target as HTMLInputElement));
                }
              : undefined,
            oninput: (e: Event) => {
              state.active = true;
              state.hasInteracted = false;
              const target = e.target as HTMLInputElement;

              // Handle original oninput logic
              const inputValue = getValue(target);

              valueState.update(attrs, inputValue);

              if (oninput) {
                oninput(inputValue);
              }

              if (rangeType) {
                const value = target.value;
                const min = parseFloat(target.min || '0');
                const max = parseFloat(target.max || '100');
                const percentage = Math.round((100 * (parseFloat(value) - min)) / (max - min));
                target.style.setProperty('--range-progress', `${percentage}%`);
              }

              // Don't validate on input, only clear error states if user is typing
              if (validate && target.classList.contains('invalid') && target.value.length > 0) {
                const validationResult = validate(value, target);
                if (typeof validationResult === 'boolean' && validationResult) {
                  target.classList.remove('invalid');
                  target.classList.add('valid');
                  state.isValid = true;
                } else if (typeof validationResult === 'string' && validationResult === '') {
                  target.classList.remove('invalid');
                  target.classList.add('valid');
                  state.isValid = true;
                }
              } else if (
                (type === 'email' || type === 'url') &&
                target.classList.contains('invalid') &&
                target.value.length > 0
              ) {
                // Clear native validation errors if user is typing and input becomes valid
                if (target.validity.valid) {
                  target.classList.remove('invalid');
                  target.classList.add('valid');
                  state.isValid = true;
                }
              }
            },
            onfocus: () => {
              state.active = true;
            },
            onblur: (e: FocusEvent) => {
              state.active = false;
              const target = e.target as HTMLInputElement;
              state.hasInteracted = true;

              // Skip validation for readonly/disabled inputs
              if (isReadonly(attrs) || attrs.disabled) {
                // Call original onblur if provided
                if (attrs.onblur) {
                  attrs.onblur(e);
                }
                if (onchange && state.inputElement) {
                  onchange(getValue(state.inputElement));
                }
                return;
              }

              if (target && validate) {
                const value = getValue(target);
                // Only validate if user has entered some text
                if (value && String(value).length > 0) {
                  const validationResult = validate(value, target);
                  state.isValid = typeof validationResult === 'boolean' ? validationResult : false;
                  setValidity(target, validationResult);

                  // Update visual validation state
                  if (typeof validationResult === 'boolean') {
                    if (validationResult) {
                      target.classList.remove('invalid');
                      target.classList.add('valid');
                    } else {
                      target.classList.remove('valid');
                      target.classList.add('invalid');
                    }
                  } else if (typeof validationResult === 'string') {
                    target.classList.remove('valid');
                    target.classList.add('invalid');
                    state.isValid = false;
                  }
                } else {
                  // Clear validation state if no text
                  target.classList.remove('valid', 'invalid');
                  state.isValid = true;
                }
              } else if (type === 'email' || type === 'url') {
                // Use browser's native HTML5 validation for email and url types
                const value = getValue(target);
                if (value && String(value).length > 0) {
                  state.isValid = target.validity.valid;
                  target.setCustomValidity(''); // Clear any custom validation message

                  if (state.isValid) {
                    target.classList.remove('invalid');
                    target.classList.add('valid');
                  } else {
                    target.classList.remove('valid');
                    target.classList.add('invalid');
                  }
                } else {
                  // Clear validation state if no text
                  target.classList.remove('valid', 'invalid');
                  state.isValid = true;
                }
              } else if (isNumeric) {
                // Use browser's native HTML5 validation for numeric inputs (handles min, max, step, etc.)
                const value = getValue(target);
                if (value !== undefined && value !== null && !isNaN(Number(value))) {
                  state.isValid = target.validity.valid;
                  target.setCustomValidity(''); // Clear any custom validation message

                  if (state.isValid) {
                    target.classList.remove('invalid');
                    target.classList.add('valid');
                  } else {
                    target.classList.remove('valid');
                    target.classList.add('invalid');
                  }
                } else {
                  // Clear validation state if no valid number
                  target.classList.remove('valid', 'invalid');
                  state.isValid = true;
                }
              }

              // Also call the original onblur handler if provided
              if (attrs.onblur) {
                attrs.onblur(e);
              }
              if (onchange && state.inputElement) {
                onchange(getValue(state.inputElement));
              }
            },
          }),
          type === 'number' && !isNonInteractive && !hideSpinners
            ? m('.number-input-controls', [
                m(
                  'button.number-input-control.number-input-control-up[type=button]',
                  {
                    'aria-label': `Increase ${label || 'value'}`,
                    title: 'Increase value',
                    tabindex: -1,
                    onmousedown: (event: MouseEvent) => event.preventDefault(),
                    onclick: () => stepNumberInput('up'),
                  },
                  m(MaterialIcon as any, { name: 'chevron', direction: 'up' })
                ),
                m(
                  'button.number-input-control.number-input-control-down[type=button]',
                  {
                    'aria-label': `Decrease ${label || 'value'}`,
                    title: 'Decrease value',
                    tabindex: -1,
                    onmousedown: (event: MouseEvent) => event.preventDefault(),
                    onclick: () => stepNumberInput('down'),
                  },
                  m(MaterialIcon as any, { name: 'chevron' })
                ),
              ])
            : undefined,
          // Clear button - only for text inputs with canClear enabled and has content
          canClear && type === 'text' && state.inputElement?.value
            ? m(MaterialIcon, {
                name: 'close',
                className: 'input-clear-btn',
                onclick: (e: MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  clearInput(oninput, onchange);
                },
              })
            : undefined,
          ...renderFieldChrome({
            label,
            id,
            isMandatory,
            isActive,
            initialValue: value !== undefined && value !== '',
            helperText,
            dataError: state.hasInteracted && !state.isValid ? dataError : undefined,
            dataSuccess: state.hasInteracted && state.isValid && state.inputElement?.value ? dataSuccess : undefined,
          }),
          maxLength && typeof value === 'string'
            ? m(CharacterCounter, {
                currentLength: value.length,
                maxLength,
                show: value.length > 0,
              })
            : undefined,
        ]);
      },
    };
  };

/** Component for entering some text */
export const TextInput = InputField<string>('text');
/** Component for entering a password */
export const PasswordInput = InputField<string>('password');
/** Component for entering a number */
export const NumberInput = InputField<number>('number');
/** Component for entering a URL */
export const UrlInput = InputField<string>('url');
/** Component for entering a color */
export const ColorInput = InputField<string>('color');
/** Component for entering a range */
export const RangeInput = InputField<number>('range', '.range-field');
/** Component for entering an email */
export const EmailInput = InputField<string>('email');

export interface FileInputAttrs extends Attributes {
  /** Displayed on the button, @default File */
  label?: string;
  /** Current value of the file input, write only */
  value?: string;
  /** Adds a placeholder message */
  placeholder?: string;
  /** If true, upload multiple files */
  multiple?: boolean;
  /** Called when the file input is changed */
  onchange?: (files: FileList) => void;
  /** If true, disable the box */
  disabled?: boolean;
  /**
   * Accepted file types, e.g. image/png, image/jpeg,
   * any image/*, video/*. audio/*, .pdf, a valid MIME type string, with no extensions, etc.
   * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#Unique_file_type_specifiers
   */
  accept?: string | string[];
}

/** Component for uploading a file */
export const FileInput: FactoryComponent<FileInputAttrs> = () => {
  let canClear = false;
  let i: HTMLInputElement;
  return {
    view: ({ attrs }) => {
      const {
        multiple,
        disabled,
        value,
        placeholder,
        onchange,
        className = 'col s12',
        accept: acceptedFiles,
        label = 'File',
      } = attrs;
      const accept = acceptedFiles
        ? acceptedFiles instanceof Array
          ? acceptedFiles.join(', ')
          : acceptedFiles
        : undefined;
      return m(
        '.file-field.input-field',
        {
          className: attrs.class || className,
        },
        [
          m('.btn', [
            m('span', label),
            m('input[type=file]', {
              title: label,
              accept,
              multiple,
              disabled,
              onchange: onchange
                ? (e: UIEvent) => {
                    const i = e.target as HTMLInputElement;
                    if (i && i.files && onchange) {
                      canClear = true;
                      onchange(i.files);
                    }
                  }
                : undefined,
            }),
          ]),
          m(
            '.file-path-wrapper',
            m('input.file-path.validate[type=text]', {
              placeholder,
              oncreate: ({ dom }) => {
                i = dom as HTMLInputElement;
                if (value) i.value = value;
              },
            })
          ),
          (canClear || i?.value) &&
            m(
              'a.waves-effect.waves-teal.btn-flat',
              {
                style: {
                  float: 'right',
                  position: 'relative',
                  top: '-3rem',
                  padding: 0,
                },
                onclick: () => {
                  canClear = false;
                  i.value = '';
                  onchange && onchange({} as FileList);
                },
              },
              m(MaterialIcon, {
                name: 'close',
                className: 'close',
              })
            ),
        ]
      );
    },
  };
};
