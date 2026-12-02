import m, { Children, FactoryComponent, Attributes, Component } from 'mithril';
import { HelperText } from './label';
import { uniqueId } from './utils';

export interface InputCheckboxAttrs extends Attributes {
  /** Optional event handler when the native checkbox changes */
  onchange?: (checked: boolean) => void;
  /** Visible label content, rendered separately from the decorative box */
  label?: Children;
  /** If true, the checkbox is checked */
  checked?: boolean;
  /** Show a mixed state. Activation checks the checkbox and emits true. */
  mixed?: boolean;
  /** Use compact desktop geometry (coarse-pointer targets remain larger) */
  compact?: boolean;
  /** If true, the checkbox is disabled */
  disabled?: boolean;
  /** Require this checkbox for native form validation */
  required?: boolean;
  /** Optional input id for the checkbox */
  inputId?: string;
  /** Classes applied to the outer row. Defaults to 'col s12'. */
  className?: string;
  /** Native form field name, not the accessible label */
  name?: string;
  /** Accessible name for a checkbox without a visible label */
  'aria-label'?: string;
  /** IDs of elements providing the accessible name */
  'aria-labelledby'?: string;
  /** IDs of external descriptions; combined with the generated description ID */
  describedBy?: string;
  'aria-describedby'?: string;
  /** Optional helper text */
  description?: string;
  /** Validation error supplied by the application */
  error?: string;
}

/** Component to show a check box */
export const InputCheckbox: FactoryComponent<InputCheckboxAttrs> = () => {
  let checkboxId: string | undefined;

  return {
    view: ({ attrs }) => {
      const {
        className = 'col s12',
        onchange,
        label,
        checked,
        mixed = false,
        compact,
        disabled,
        required,
        description,
        error,
        style,
        inputId,
        name,
        describedBy,
      } = attrs;
      if (!checkboxId) checkboxId = inputId || uniqueId();
      const descriptionId = `${checkboxId}-description`;
      const errorId = `${checkboxId}-error`;
      const descriptionIds =
        [describedBy, attrs['aria-describedby'], description && descriptionId, error && errorId]
          .filter(Boolean).join(' ') || undefined;
      const syncMixed = ({ dom }: { dom: Element }) => {
        (dom as HTMLInputElement).indeterminate = mixed;
      };
      return m(
        'div',
        {
          className: [className, compact ? 'mm-checkbox--compact' : ''].filter(Boolean).join(' ') || undefined,
          style,
        },
        m('label.mm-checkbox', { for: checkboxId }, [
          m('input.mm-checkbox__input[type=checkbox]', {
            id: checkboxId,
            name,
            checked: mixed ? false : checked,
            disabled,
            required,
            'aria-label': attrs['aria-label'],
            'aria-labelledby': attrs['aria-labelledby'],
            'aria-describedby': descriptionIds,
            'aria-invalid': error ? 'true' : undefined,
            'aria-checked': mixed ? 'mixed' : undefined,
            oncreate: syncMixed,
            onupdate: syncMixed,
            onchange: (e: Event) => onchange?.((e.currentTarget as HTMLInputElement).checked),
          }),
          m('span.mm-checkbox__box', { 'aria-hidden': 'true' }),
          label != null && m('span.mm-checkbox__label', label),
        ]),
        description &&
          m('div', { id: descriptionId }, m(HelperText, { className: 'input-checkbox-desc', helperText: description })),
        error && m('div.mm-checkbox__error[role=alert]', { id: errorId }, error)
      );
    },
  };
};

export interface InputOption<T extends string | number> {
  /** Option ID */
  id: T;
  /** Displayed label */
  label: string;
  /** Optional title, often used to display a tooltip - will only work when choosing browser-defaults */
  title?: string;
  /** Is the option disabled? */
  disabled?: boolean;
  /** Select image */
  img?: string;
  /** Select group label */
  group?: string;
  /** Optional class name */
  className?: string;
  /** Optional description */
  description?: string;
}

export interface OptionsAttrs<T extends string | number> extends Attributes {
  /** Element ID */
  id?: string;
  /** Optional title or label */
  label?: string;
  /** The options that you have */
  options: InputOption<T>[];
  /** Event handler that is called when an option is changed */
  onchange?: (checkedIds: T[]) => void;
  /** Currently selected ids. This property controls the component state and should be updated externally to change selection programmatically. */
  checkedId?: T | T[];
  /** Optional description */
  description?: string;
  /** Optional CSS that is added to the input checkbox, e.g. if you add col s4, the items will be put inline */
  checkboxClass?: string;
  /** If true, start on a new row */
  newRow?: boolean;
  /** If true, add a mandatory '*' after the label */
  isMandatory?: boolean;
  /** If true, disable the options. */
  disabled?: boolean;
  /** Layout for the options: 'vertical' (default) or 'horizontal' */
  layout?: 'vertical' | 'horizontal';
  /** If true, show select all/none buttons */
  showSelectAll?: boolean;
  /** Text for select all button */
  selectAllText?: string;
  /** Text for select none button */
  selectNoneText?: string;
}

/** Reusable layout component for rendering options horizontally or vertically */
export const OptionsList: Component<{
  options: Array<{ component: any; props: any; key: string | number }>;
  layout: 'vertical' | 'horizontal';
}> = {
  view: ({ attrs: { options, layout } }) => {
    const optionElements = options.map(({ component, props, key }) => m(component, { ...props, key }));

    return layout === 'horizontal' ? m('div.grid-container', optionElements) : optionElements;
  },
};

const usesGridColumns = (classNames: Array<string | undefined>) =>
  classNames.some((className) => className?.split(/\s+/).includes('col'));

/** A list of checkboxes */
export const Options = <T extends string | number>(): Component<OptionsAttrs<T>> => {
  const state = {
    componentId: '',
  };

  const selectAll = (options: InputOption<T>[], onchange?: (checkedIds: T[]) => void) => {
    const allIds = options.map((option) => option.id);
    onchange && onchange(allIds);
  };

  const selectNone = (onchange?: (checkedIds: T[]) => void) => {
    onchange && onchange([]);
  };

  const handleChange = (propId: T, checked: boolean, checkedIds: T[], onchange?: (checkedIds: T[]) => void) => {
    const newCheckedIds = checkedIds.filter((i) => i !== propId);
    if (checked) {
      newCheckedIds.push(propId);
    }
    onchange && onchange(newCheckedIds);
  };

  return {
    oninit: ({ attrs }) => {
      state.componentId = attrs.id || uniqueId();
    },
    view: ({
      attrs: {
        checkedId,
        label,
        options = [],
        description,
        className = 'col s12',
        style,
        disabled,
        checkboxClass,
        newRow,
        isMandatory,
        layout = 'vertical',
        showSelectAll = false,
        selectAllText = 'Select All',
        selectNoneText = 'Select None',
        onchange,
      },
    }) => {
      // Derive checked IDs from props
      const checkedIds = checkedId !== undefined ? (Array.isArray(checkedId) ? checkedId : [checkedId]) : [];

      const isChecked = (id: T) => checkedIds.includes(id);

      const cn = [newRow ? 'clear' : '', className].filter(Boolean).join(' ').trim() || undefined;

      const optionItems = options.map((option) => ({
        component: InputCheckbox,
        props: {
          disabled: disabled || option.disabled,
          label: option.label,
          onchange: onchange ? (v: boolean) => handleChange(option.id, v, checkedIds, onchange) : undefined,
          className: option.className || checkboxClass || '',
          checked: isChecked(option.id),
          description: option.description,
          inputId: `${state.componentId}-${option.id}`,
        },
        key: option.id,
      }));

      const optionsContent = m(OptionsList, {
        options: optionItems,
        layout,
      });
      const optionsUseGrid = usesGridColumns(
        optionItems.map(({ props }) => props.className)
      );

      return m('div', { id: state.componentId, className: cn, style }, m('fieldset.mm-options', {
        'aria-describedby': description ? `${state.componentId}-description` : undefined,
      }, [
        label && m('legend.form-group-label', label + (isMandatory ? ' *' : '')),
        showSelectAll &&
          m('div.select-all-controls', { style: { marginBottom: '10px' } }, [
            m(
              'a',
              {
                href: '#',
                onclick: (e: Event) => {
                  e.preventDefault();
                  selectAll(options, onchange);
                },
                style: { marginRight: '15px' },
              },
              selectAllText
            ),
            m(
              'a',
              {
                href: '#',
                onclick: (e: Event) => {
                  e.preventDefault();
                  selectNone(onchange);
                },
              },
              selectNoneText
            ),
          ]),
        description && m('div', { id: `${state.componentId}-description` }, m(HelperText, { helperText: description })),
        m('div', { className: optionsUseGrid ? 'row' : undefined }, optionsContent),
      ]));
    },
  };
};
