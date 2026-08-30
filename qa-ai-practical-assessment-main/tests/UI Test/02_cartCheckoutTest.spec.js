const { test, expect } = require('@playwright/test');
const { POManager } = require('../../UI/pageobjects/POManager');
const { generateUniqueUser } = require('../../commonUtils/utils');

async function registerLoginAndAddToCart(po) {
  const user = generateUniqueUser();
  const registerPage = po.getRegisterPage();
  await registerPage.goto();
  await registerPage.registerWith(user);

  const loginPage = po.getLoginPage();
  await loginPage.loginAs(user.email, user.password);

  const productsPage = po.getProductsPage();
  await productsPage.goto();
  const firstProduct = await productsPage.openFirstInStockProduct();
  await productsPage.addCurrentProductToCart();
  await productsPage.openAnotherInStockProduct(firstProduct);
  await productsPage.addCurrentProductToCart();

  return user;
}

test.describe('UI-AC2 End-to-End Purchase Flow', () => {
  test('TC-UI-05: add multiple items and update quantity recalculates totals @smoke', async ({ page }) => {
    const po = new POManager(page);
    await registerLoginAndAddToCart(po);

    const cartPage = po.getCartPage();
    await cartPage.goto();
    await expect(cartPage.lineItem.first()).toBeVisible();

    await cartPage.setQuantityForLine(0, 2);
    await expect(cartPage.cartTotal).not.toHaveText('0.00');
  });

  test('TC-UI-06: Cash on Delivery checkout with double confirm generates an invoice @smoke', async ({ page }) => {
    const po = new POManager(page);
    const user = await registerLoginAndAddToCart(po);

    const cartPage = po.getCartPage();
    await cartPage.goto();
    await cartPage.proceedToCheckout.click();

    const checkoutPage = po.getCheckoutPage();
    await cartPage.proceedToAddress.click();
    await checkoutPage.fillBillingAddress(user.address);
    await checkoutPage.proceedToPaymentStep();
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.confirmTwice();

    await expect(page.getByText('Payment was successful')).toBeVisible();
  });

  test('TC-UI-07: a single Confirm click does not yet generate an invoice @regression', async ({ page }) => {
    const po = new POManager(page);
    const user = await registerLoginAndAddToCart(po);

    const cartPage = po.getCartPage();
    await cartPage.goto();
    await cartPage.proceedToCheckout.click();

    const checkoutPage = po.getCheckoutPage();
    await cartPage.proceedToAddress.click();
    await checkoutPage.fillBillingAddress(user.address);
    await checkoutPage.proceedToPaymentStep();
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.confirmOnce();

    await expect(page.getByText('Payment was successful')).not.toBeVisible();
  });

  test('TC-UI-08: checkout is blocked with an incomplete billing address @regression', async ({ page }) => {
    const po = new POManager(page);
    const user = await registerLoginAndAddToCart(po);

    const cartPage = po.getCartPage();
    await cartPage.goto();
    await cartPage.proceedToCheckout.click();

    const checkoutPage = po.getCheckoutPage();
    await cartPage.proceedToAddress.click();
    await checkoutPage.fillBillingAddress({ ...user.address, house_number: '' });

    await expect(checkoutPage.proceedToPayment).toBeDisabled();
  });
});
