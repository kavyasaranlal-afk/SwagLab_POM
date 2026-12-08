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
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };