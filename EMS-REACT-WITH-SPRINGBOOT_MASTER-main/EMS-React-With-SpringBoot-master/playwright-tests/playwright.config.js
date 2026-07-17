const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Playwright will search for tests inside this folder.
  testDir: './tests',

  // For learning, execute tests one by one.
  fullyParallel: false,

  // Maximum time allowed for one test.
  timeout: 30000,

  // Maximum time allowed for assertions.
  expect: {
    timeout: 5000,
  },

  // Generate terminal and HTML reports.
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    // React frontend URL.
    baseURL: 'http://localhost:5173',

    // Take screenshots when tests fail.
    screenshot: 'only-on-failure',

    // Keep videos only for failed tests.
    video: 'retain-on-failure',

    // Generate a trace when a retry occurs.
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',

      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});