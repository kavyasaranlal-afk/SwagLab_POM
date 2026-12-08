const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Validate title and URL of the login page
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page).toHaveURL('https://www.saucedemo.com/');

  // Username and password come from the .env file
  await loginPage.login(process.env.SWAG_USERNAME, process.env.SWAG_PASSWORD);

  // Validate URL after login
  await expect(page).toHaveURL(/inventory\.html/);

  // Save the logged-in session
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
  // Temporary wait to see the page
  await page.waitForTimeout(5000);
});