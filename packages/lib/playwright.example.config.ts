import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './example-e2e',
  testMatch: ['example-search.spec.ts', 'navigation.spec.ts'],
  use: {
    baseURL: 'http://127.0.0.1:1236',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'pnpm --dir ../example exec vite --host 127.0.0.1 --port 1236 --strictPort',
    url: 'http://127.0.0.1:1236',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
