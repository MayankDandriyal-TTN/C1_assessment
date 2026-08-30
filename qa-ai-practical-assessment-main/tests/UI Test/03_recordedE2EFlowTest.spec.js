const { test, expect } = require('@playwright/test');
const { POManager } = require('../../UI/pageobjects/POManager');
const { getRecordedUserDataset } = require('../../commonUtils/utils');

test.describe('UI-AC3 Recorded End-to-End User Flow', () => {
  test('TC-UI-09: full recorded journey - register, shop, checkout @smoke', async ({ page }) => {
    test.setTimeout(120000);
    const po = new POManager(page);
    const user = getRecordedUserDataset();

    const loginPage = po.getLoginPage();
    await loginPage.gotoFromHome();
    await loginPage.goToRegisterFromLogin();

    const registerPage = po.getRegisterPage();
    await registerPage.registerWith(user);
    await expect(page).toHaveURL(/login/);

    await loginPage.loginAs(user.email, user.password);
    await expect(page).toHaveURL(/account/);

    const productsPage = po.getProductsPage();
    await productsPage.navHome.click();
    await productsPage.openFirstInStockProduct();
    await productsPage.addCurrentProductToCart();
    await productsPage.addCurrentProductToFavorites();

    await productsPage.openInStockProductByName('Slip Joint Pliers');
    await productsPage.addCurrentProductToCart();
    await productsPage.addCurrentProductToCompare();

    // Prefer "Pliers" when in stock; otherwise use another in-stock product for cart actions
    await productsPage.openInStockProductByName('Pliers');
    await productsPage.addCurrentProductToCompare();
    await productsPage.increaseQuantity(1);
    await productsPage.addCurrentProductToCart();

    const cartPage = po.getCartPage();
    await cartPage.goto();
    await cartPage.proceedToCheckout.click();
    await cartPage.proceedToAddress.click();

    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillBillingAddress(user.address);
    await checkoutPage.proceedToPaymentStep();
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.confirmTwice();

    await expect(page.getByText('Payment was successful')).toBeVisible();

    await productsPage.navCategories.click();
    await expect(productsPage.navCategories).toBeVisible();
  });
});
