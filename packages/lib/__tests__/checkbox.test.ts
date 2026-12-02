import m from 'mithril';
import { InputCheckbox, Options } from '../src/option';
import { cleanup, render } from './test-utils';

describe('InputCheckbox', () => {
  afterEach(cleanup);

  it('keeps rich label content separate from the decorative box', () => {
    const result = render(InputCheckbox, {
      label: m('strong', 'Subscribe'),
      className: 'custom-row',
      compact: true,
    });
    expect(result.getByRole('checkbox', { name: 'Subscribe' })).toBeInTheDocument();
    expect(result.container.firstElementChild).toHaveClass('custom-row', 'mm-checkbox--compact');
    expect(result.container.querySelector('.mm-checkbox__box')).toBeEmptyDOMElement();
    expect(result.container.querySelector('.mm-checkbox__box')).toHaveAttribute('aria-hidden', 'true');
    expect(result.container.querySelector('.mm-checkbox__label strong')).toHaveTextContent('Subscribe');
  });

  it('renders a box and forwards accessible and form attributes without a visible label', () => {
    const result = render(InputCheckbox, {
      'aria-label': 'Select row',
      'aria-labelledby': 'row-title',
      describedBy: 'extra-help',
      description: 'Selection help',
      name: 'selection',
      inputId: 'selection',
    });
    const input = result.getByRole('checkbox', { name: 'Select row' });
    expect(input).toHaveAttribute('name', 'selection');
    expect(input).toHaveAttribute('id', 'selection');
    expect(input).toHaveAttribute('aria-labelledby', 'row-title');
    expect(input).toHaveAttribute('aria-describedby', 'extra-help selection-description');
    expect(result.container.querySelector('#selection-description')).toHaveTextContent('Selection help');
    expect(result.container.querySelector('.mm-checkbox__box')).toBeInTheDocument();
  });

  it.each([false, true])('synchronizes mixed state with checked=%s on activation and redraws', (checked) => {
    const onchange = vi.fn();
    const attrs = { checked, mixed: true, label: 'Select all', onchange };
    const result = render(InputCheckbox, attrs);
    const input = result.getByRole('checkbox') as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input).toHaveAttribute('aria-checked', 'mixed');
    input.click();
    expect(onchange).toHaveBeenCalledExactlyOnceWith(true);
    result.rerender(InputCheckbox, attrs);
    expect(input.indeterminate).toBe(true);
    result.rerender(InputCheckbox, { ...attrs, mixed: false, checked: true });
    expect(input.indeterminate).toBe(false);
    expect(input.checked).toBe(true);
    expect(input).not.toHaveAttribute('aria-checked');
  });

  it('keeps stable ids and supports native uncontrolled and disabled interaction', () => {
    const onchange = vi.fn();
    const result = render(InputCheckbox, { label: 'Enable', onchange });
    const input = result.getByRole('checkbox') as HTMLInputElement;
    const id = input.id;
    input.click();
    expect(input.checked).toBe(true);
    expect(onchange).toHaveBeenCalledExactlyOnceWith(true);
    result.rerender(InputCheckbox, { label: 'Enable', onchange, disabled: true });
    expect(input.id).toBe(id);
    input.click();
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it('exposes native required validation and associates an external description and error', () => {
    const attrs = {
      inputId: 'accept',
      label: 'Accept terms',
      required: true,
      description: 'Read the terms.',
      describedBy: 'external',
      error: 'Please accept the terms.',
    };
    const result = render(InputCheckbox, attrs);
    const input = result.getByRole('checkbox', { name: 'Accept terms' }) as HTMLInputElement;
    expect(input).toBeRequired();
    expect(input.checkValidity()).toBe(false);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'external accept-description accept-error');
    expect(result.container.querySelector('#accept-error')).toHaveTextContent('Please accept the terms.');

    input.click();
    expect(input.checkValidity()).toBe(true);
    result.rerender(InputCheckbox, { ...attrs, error: undefined });
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAttribute('aria-describedby', 'external accept-description');
    expect(result.container.querySelector('#accept-error')).toBeNull();
  });
});

describe('Options', () => {
  afterEach(cleanup);

  it('groups choices with a legend and linked description without nesting a form', () => {
    const result = render(Options<string>(), {
      id: 'preferences',
      label: 'Preferences',
      description: 'Choose your preferences.',
      options: [{ id: 'news', label: 'News' }, { id: 'alerts', label: 'Alerts' }],
    });
    const group = result.getByRole('group', { name: 'Preferences' });
    expect(group.tagName).toBe('FIELDSET');
    expect(group).toHaveAttribute('aria-describedby', 'preferences-description');
    expect(result.container.querySelector('#preferences-description')).toHaveTextContent('Choose your preferences.');
    expect(group.querySelectorAll('input[type="checkbox"]')).toHaveLength(2);
    expect(group.querySelector('form')).toBeNull();
  });
});
