class CartPage {
  constructor(page) {
    this.page = page;

    // Locators of the cart page
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
  }

  // Click the checkout button
  async clickCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };