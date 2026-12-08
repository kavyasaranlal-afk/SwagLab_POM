class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators of the login page
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  // Open the login page
  async open() {
    await this.page.goto('/');
  }

  // Enter credentials and click login
  async login(user, pass) {
   // Type slowly so the username is visible
    await this.username.pressSequentially(user, { delay: 200 });

    // Type slowly so the password is visible
    await this.password.pressSequentially(pass, { delay: 200 });

    // Wait 2 seconds before clicking Login
    await this.page.waitForTimeout(2000);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };