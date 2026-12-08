const { test, expect } = require('@playwright/test');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const data = require('../testdata/checkoutData.json');

test('Swag Labs checkout flow', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await productsPage.open();

  // Validate URL and "Products" text
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(productsPage.heading).toHaveText('Products');

  // Sort low to high and add the first product
  await productsPage.sortLowToHigh();
  await productsPage.addFirstProduct();

  // Go to cart and validate URL
  await productsPage.openCart();
  await expect(page).toHaveURL(/cart\.html/);

  // Validate checkout button text and continue shopping button
  await expect(cartPage.checkoutButton).toHaveText('Checkout');
  await expect(cartPage.continueShoppingButton).toBeVisible();

  // Click checkout and validate the information page
  await cartPage.clickCheckout();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(checkoutPage.heading).toHaveText('Checkout: Your Information');

  // Fill data from the JSON file and continue
  await checkoutPage.fillInformation(data);
  await checkoutPage.clickContinue();
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  // Take a screenshot
  await page.screenshot({ path: 'screenshots/checkout.png', fullPage: true });

  // Wait to see the page
  await page.waitForTimeout(5000);
});