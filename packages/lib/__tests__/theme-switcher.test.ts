import { vi } from 'vitest';
import { ThemeManager } from '../src/theme-switcher';

describe('ThemeManager named themes', () => {
  const root = document.documentElement;

  beforeEach(() => {
    ThemeManager.setUseLocalStorage(false);
    ThemeManager.setTheme('auto');
    root.removeAttribute('style');
    localStorage.clear();
  });

  afterEach(() => {
    ThemeManager.setTheme('auto');
    ThemeManager.setUseLocalStorage(true);
    root.removeAttribute('style');
    vi.unstubAllGlobals();
  });

  it('accepts and restores an unregistered name without applying overrides', () => {
    ThemeManager.setUseLocalStorage(true);
    ThemeManager.setTheme('unregistered');
    expect(root.getAttribute('data-theme')).toBe('unregistered');
    expect(ThemeManager.getEffectiveTheme()).toBe('light');
    expect(root.style.getPropertyValue('color-scheme')).toBe('');
    expect(localStorage.getItem('mm-theme')).toBe('unregistered');

    ThemeManager.setTheme('light', false);
    ThemeManager.initialize();
    expect(ThemeManager.getTheme()).toBe('unregistered');
    expect(root.getAttribute('data-theme')).toBe('unregistered');
  });

  it('applies the registered base and overrides, restoring prior inline styles on exit', () => {
    root.style.setProperty('--mm-primary-color', 'red', 'important');
    root.style.setProperty('color-scheme', 'light');
    ThemeManager.register('night-test', {
      base: 'dark',
      vars: { '--mm-primary-color': 'blue', '--mm-surface-color': 'black' },
    });
    ThemeManager.setTheme('night-test');
    expect(root.getAttribute('data-theme')).toBe('night-test');
    expect(root.getAttribute('data-mm-theme-base')).toBe('dark');
    expect(root.style.getPropertyValue('--mm-primary-color')).toBe('blue');
    expect(root.style.getPropertyValue('color-scheme')).toBe('dark');
    expect(ThemeManager.getEffectiveTheme()).toBe('dark');

    ThemeManager.setTheme('light');
    expect(root.hasAttribute('data-mm-theme-base')).toBe(false);
    expect(root.style.getPropertyValue('--mm-primary-color')).toBe('red');
    expect(root.style.getPropertyPriority('--mm-primary-color')).toBe('important');
    expect(root.style.getPropertyValue('--mm-surface-color')).toBe('');
    expect(root.style.getPropertyValue('color-scheme')).toBe('light');
  });

  it('updates an active registration and respects a later external inline edit', () => {
    ThemeManager.setTheme('updated-test');
    ThemeManager.register('updated-test', { base: 'dark', vars: { '--mm-primary-color': 'blue' } });
    expect(root.style.getPropertyValue('color-scheme')).toBe('dark');
    ThemeManager.register('updated-test', { base: 'light', vars: { '--mm-surface-color': 'white' } });
    expect(root.style.getPropertyValue('--mm-primary-color')).toBe('');
    expect(root.style.getPropertyValue('color-scheme')).toBe('light');
    expect(ThemeManager.getEffectiveTheme()).toBe('light');
    root.style.setProperty('--mm-surface-color', 'pink');
    ThemeManager.setTheme('auto');
    expect(root.style.getPropertyValue('--mm-surface-color')).toBe('pink');
    expect(root.style.getPropertyValue('color-scheme')).toBe('');
  });

  it('keeps auto system preference and per-call persistence behavior', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
    ThemeManager.register('auto-test', { base: 'light', vars: {} });
    ThemeManager.setTheme('auto-test', true);
    expect(localStorage.getItem('mm-theme')).toBe('auto-test');
    ThemeManager.setTheme('auto', false);
    expect(root.hasAttribute('data-theme')).toBe(false);
    expect(root.hasAttribute('data-mm-theme-base')).toBe(false);
    expect(root.style.getPropertyValue('color-scheme')).toBe('');
    expect(ThemeManager.getEffectiveTheme()).toBe('dark');
    expect(localStorage.getItem('mm-theme')).toBe('auto-test');
  });

  it('rejects reserved names and variables outside the mm namespace', () => {
    expect(() => ThemeManager.register('dark', { base: 'dark', vars: {} })).toThrow();
    expect(() => ThemeManager.register('invalid-test', { base: 'light', vars: { color: 'red' } })).toThrow();
  });
});
