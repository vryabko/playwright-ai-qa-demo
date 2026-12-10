import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  // CI runs in shards: each shard writes a blob report, and the report job merges them into one HTML report.
  reporter: process.env.CI ? [['blob'], ['list']] : [['html', { open: 'never' }], ['list']],
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /ui\/auth\.setup\.ts/, use: { baseURL: 'https://www.saucedemo.com' } },
    ...(['chromium', 'firefox', 'webkit'] as const).map((b) => ({
      name: b,
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: {
        ...devices[b === 'chromium' ? 'Desktop Chrome' : b === 'firefox' ? 'Desktop Firefox' : 'Desktop Safari'],
        baseURL: 'https://www.saucedemo.com',
        storageState: '.auth/standard_user.json',
      },
    })),
    {
      name: 'mobile',
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: { ...devices['Pixel 7'], baseURL: 'https://www.saucedemo.com', storageState: '.auth/standard_user.json' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },
  ],
});
