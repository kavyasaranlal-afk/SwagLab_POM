class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Locators of the checkout information page
    this.heading = page.locator('.title');
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
  }

  // Fill the form using the JSON data
  async fillInformation(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.postalCode.fill(data.postalCode);
  }

  // Click the continue button
  async clickContinue() {
    await this.continueButton.click();
  }
}

module.exports = { CheckoutPage };