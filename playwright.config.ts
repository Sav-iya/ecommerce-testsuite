import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  workers: 2,
  use: {
    baseURL: 'https://automationexercise.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  reporter: [
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'results/results.xml' }],
    ['json', { outputFile: 'results/results.json' }],
    ['allure-playwright'],
  ],
});
