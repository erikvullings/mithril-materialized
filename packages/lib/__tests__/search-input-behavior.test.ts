import { Autocomplete } from '../src/autocomplete';
import { SearchSelect } from '../src/search-select';
import { TextArea, TextInput } from '../src/input';
import { Chips } from '../src/chip';
import { CommandPalette } from '../src/command-palette';
import { cleanup, fireEvent, render } from './test-utils';

const expectSuppressed = (input: HTMLInputElement | HTMLTextAreaElement) => {
  expect(input).toHaveAttribute('autocomplete', 'off');
  expect(input).toHaveAttribute('autocorrect', 'off');
  expect(input).toHaveAttribute('autocapitalize', 'none');
  expect(input.spellcheck).toBe(false);
};

describe('search input behavior', () => {
  afterEach(cleanup);

  it('lets ordinary text inputs opt in without changing their default behavior', () => {
    const component = TextInput;
    const result = render(component, { label: 'Search' });
    const input = result.getByLabelText('Search') as HTMLInputElement;
    expect(input).not.toHaveAttribute('autocorrect');
    result.rerender(component, { label: 'Search', suppressNativeSuggestions: true });
    expectSuppressed(input);
    result.rerender(component, { label: 'Search', suppressNativeSuggestions: false });
    expect(input).not.toHaveAttribute('autocorrect');
    expect(input).not.toHaveAttribute('spellcheck');
  });

  it('suppresses native suggestions in Autocomplete, with an opt-out', () => {
    const result = render(Autocomplete, { label: 'Search', data: { Collection: null } });
    const input = result.getByLabelText('Search') as HTMLInputElement;
    expectSuppressed(input);
    result.rerender(Autocomplete, {
      label: 'Search', data: { Collection: null }, suppressNativeSuggestions: false,
    });
    expect(input).not.toHaveAttribute('autocorrect');
    expect(input).not.toHaveAttribute('spellcheck');
  });

  it('restores textarea attributes when suppression is removed', () => {
    const attrs = { label: 'Notes', autocomplete: 'on' as const, suppressNativeSuggestions: true };
    const result = render(TextArea, attrs);
    const input = result.getByLabelText('Notes') as HTMLTextAreaElement;
    expectSuppressed(input);
    result.rerender(TextArea, { label: 'Notes', autocomplete: 'on' });
    expect(input).toHaveAttribute('autocomplete', 'on');
    expect(input).not.toHaveAttribute('autocorrect');
    expect(input).not.toHaveAttribute('spellcheck');
  });

  it('suppresses suggestions for chips with custom autocomplete, but not ordinary chips', () => {
    const result = render(Chips, { label: 'Tags' });
    const input = result.container.querySelector('input') as HTMLInputElement;
    expect(input).not.toHaveAttribute('autocorrect');
    result.rerender(Chips, { label: 'Tags', autocompleteOptions: { data: { Collection: null } } });
    expectSuppressed(input);
    result.rerender(Chips, { label: 'Tags' });
    expect(input).not.toHaveAttribute('autocorrect');
  });

  it('suppresses command palette suggestions and supports opting out', () => {
    const palette = CommandPalette<string>();
    const attrs = { isOpen: true, commands: [{ id: 'one', label: 'One', execute: jest.fn() }] };
    const result = render(palette, attrs);
    const input = result.container.querySelector('input') as HTMLInputElement;
    expectSuppressed(input);
    result.rerender(palette, { ...attrs, suppressNativeSuggestions: false });
    expect(input).not.toHaveAttribute('autocorrect');
    expect(input).not.toHaveAttribute('spellcheck');
  });

  it('suppresses suggestions and ignores composing Enter in SearchSelect', () => {
    const component = SearchSelect<string>();
    const onchange = jest.fn();
    const attrs = { label: 'Search', multiple: false, options: [{ id: 'one', label: 'One' }], onchange };
    const result = render(component, attrs);
    fireEvent.click(result.container.querySelector('.chips-container') as HTMLElement);
    result.rerender(component, attrs);
    const input = result.container.querySelector('.search-select-input') as HTMLInputElement;
    expectSuppressed(input);
    fireEvent.change(input, 'One');
    result.rerender(component, attrs);
    fireEvent.keyDown(input, 'Enter', { isComposing: true });
    expect(onchange).not.toHaveBeenCalled();
    fireEvent.keyDown(input, 'Enter');
    expect(onchange).toHaveBeenCalledWith(['one']);
  });
});
