import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  use: {
    baseURL: process.env['T2_TEST_URL'] || 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    launchOptions: process.env['T2_BROWSER_PATH'] ? { executablePath: process.env['T2_BROWSER_PATH'] } : {},
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: process.env['T2_TEST_URL'] ? undefined : {
    command: 'pnpm run preview --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env['CI'],
    timeout: 120_000,
  },
});
