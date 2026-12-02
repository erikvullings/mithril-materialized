import { defineConfig } from '@playwright/test';
import config from './playwright.config';

export default defineConfig(config, {
  testMatch: ['input-alignment.spec.ts', 'checkbox.spec.ts', 'search-select-space.spec.ts', 'select-accessibility.spec.ts'],
  webServer: undefined,
});
