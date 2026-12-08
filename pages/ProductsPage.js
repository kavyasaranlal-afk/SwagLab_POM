class ProductsPage {
  constructor(page) {
    this.page = page;

    // Locators of the products page
    this.heading = page.locator('.title');
    this.sortDropdown = page.locator('.product_sort_container');
    this.firstAddButton = page.locator('.inventory_item').first().locator('button');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  // Open the products page
  async open() {
    await this.page.goto('/inventory.html');
  }

  // Sort products by price: low to high
  async sortLowToHigh() {
    await this.sortDropdown.selectOption('lohi');
  }

  // Add the first product to the cart
  async addFirstProduct() {
    await this.firstAddButton.click();
  }

  // Go to the cart page
  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = { ProductsPage };