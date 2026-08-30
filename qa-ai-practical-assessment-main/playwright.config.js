// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/** Optional demo delay (ms). Default 0 to avoid headed-run timeouts. Example: SLOW_MO=200 */
const slowMo = Number(process.env.SLOW_MO || 0);

module.exports = defineConfig({
  testDir: './tests',
  timeout: 90 * 1000,
  expect: { timeout: 8000 },
  fullyParallel: false,
  workers: 1,
  retries: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'execution-reports/html-report', open: 'never' }],
    ['json', { outputFile: 'execution-reports/results.json' }],
  ],
  use: {
    baseURL: process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com',
    navigationTimeout: 45 * 1000,
    actionTimeout: 20 * 1000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
      ...(slowMo > 0 ? { slowMo } : {}),
    },
  },
  projects: [
    {
      name: 'ui-chromium',
      testDir: './tests/UI Test',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api',
      testDir: './tests/API Test',
      timeout: 60 * 1000,
      use: {
        baseURL: process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com',
      },
    },
  ],
});
