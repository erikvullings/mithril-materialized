import m from 'mithril';
import { Collapsible, CollapsibleItem, type CollapsibleAttrs } from '../src/collapsible';
import { cleanup, fireEvent, render } from './test-utils';

describe('Collapsible', () => {
  afterEach(cleanup);

  const items = [
    { header: 'First', body: '<strong>First body</strong>', active: true },
    { header: 'Second', body: m('span', 'Second body') },
    { header: 'Third', body: 'Third body' },
  ];

  it('renders native disclosure controls and preserves the header and initial state', () => {
    const result = render(Collapsible, { header: 'Sections', items, className: 'custom' });

    expect(result.container.querySelector('ul')).toHaveClass('collapsible', 'with-header', 'custom');
    expect(result.container.querySelector('.collapsible-main-header')).toHaveTextContent('Sections');
    const details = result.container.querySelectorAll('details');
    expect(details).toHaveLength(3);
    expect(details[0].open).toBe(true);
    expect(details[1].open).toBe(false);
    expect(details[0].querySelector('summary')).toHaveTextContent('First');
    expect(details[0].querySelector('.collapsible-body strong')).toHaveTextContent('First body');
    expect(details[1].querySelector('.collapsible-body span')).toHaveTextContent('Second body');
  });

  it('toggles one item at a time in accordion mode', () => {
    const attrs: CollapsibleAttrs = { items };
    const result = render(Collapsible, attrs);
    const summaries = result.container.querySelectorAll('summary');
    const details = result.container.querySelectorAll('details');

    fireEvent.click(summaries[1]);
    result.rerender(Collapsible, attrs);
    expect(Array.from(details, (item) => item.open)).toEqual([false, true, false]);
    expect(details[1].parentElement).toHaveClass('active');

    fireEvent.click(summaries[1]);
    result.rerender(Collapsible, attrs);
    expect(Array.from(details, (item) => item.open)).toEqual([false, false, false]);
  });

  it('allows independent items to remain open in expandable mode', () => {
    const attrs: CollapsibleAttrs = { items, accordion: false };
    const result = render(Collapsible, attrs);
    fireEvent.click(result.container.querySelectorAll('summary')[1]);
    result.rerender(Collapsible, attrs);
    expect(Array.from(result.container.querySelectorAll('details'), (item) => item.open))
      .toEqual([true, true, false]);
  });

  it('keeps icon-only items named and invokes the standalone item callback once', () => {
    const onToggle = jest.fn();
    const result = render(CollapsibleItem, { iconName: 'place', isActive: false, onToggle });
    const summary = result.container.querySelector('summary')!;
    expect(summary).toHaveAccessibleName('place');
    fireEvent.click(summary);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(result.container.querySelector('details')!.open).toBe(false);
  });

  it('does not intercept interactive content in a header', () => {
    const onToggle = jest.fn();
    const result = render(CollapsibleItem, {
      header: m('a', { href: '#details' }, 'More information'),
      isActive: false,
      onToggle,
    });
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    result.container.querySelector('a')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(onToggle).not.toHaveBeenCalled();
  });
});
