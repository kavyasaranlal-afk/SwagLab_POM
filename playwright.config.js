const { defineConfig, devices } = require('@playwright/test');

// Load values from the .env file
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  reporter: 'html',

 use: {
    baseURL: process.env.BASE_URL,
    headless: false,
    // Slow down each action by 2 seconds
    launchOptions: { slowMo: 2000 },
  },

  projects: [
    // Runs first and saves the login session
    { name: 'setup', testMatch: /.*\.setup\.js/ },

    // Main tests use the saved session
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup'],
    },
  ],
});