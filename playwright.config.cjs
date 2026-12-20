const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',
  globalTimeout: 2 * 60 * 1000,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'https://canoeoutfitters.ddev.site',
    ignoreHTTPSErrors: true,
    browserName: 'chromium',
  },
});
