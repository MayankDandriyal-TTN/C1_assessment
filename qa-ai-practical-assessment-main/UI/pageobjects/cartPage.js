const { WebUtils } = require('../utilities/webUtils');

class CartPage {
  constructor(page) {
    this.page = page;
    this.web = new WebUtils(page);
    this.lineItem = page.getByRole('spinbutton');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.cartTotal = page.locator('[data-test="cart-total"]');
    this.proceedToCheckout = page.locator('[data-test="proceed-1"]');
    this.proceedToAddress = page.locator('[data-test="proceed-2"]');
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.emptyCartMessage = page.getByText(/cart is empty/i);
  }

  async goto() {
    // Prefer SPA cart link so client cart state is not raced by a hard reload.
    if (await this.navCart.isVisible().catch(() => false)) {
      await this.navCart.click();
      try {
        await this.page.waitForURL(/checkout/, { timeout: 10000 });
        await this.#waitForCartReady();
        return;
      } catch {
        // Fall through to direct navigation.
      }
    }

    await this.web.goto('/checkout');
    await this.page.waitForURL(/checkout/);
    await this.#waitForCartReady();
  }

  async #waitForCartReady() {
    await Promise.race([
      this.proceedToCheckout.waitFor({ state: 'visible', timeout: 15000 }),
      this.lineItem.first().waitFor({ state: 'visible', timeout: 15000 }),
      this.emptyCartMessage.waitFor({ state: 'visible', timeout: 15000 }),
    ]).catch(() => {});
  }

  async setQuantityForLine(index, qty) {
    const input = this.lineItem.nth(index);
    await input.fill(String(qty));
    await input.press('Tab');
  }

  async setQuantityForProduct(productName, qty) {
    const input = this.page.getByRole('spinbutton', { name: new RegExp(`Quantity for ${productName}`, 'i') });
    if (await input.count()) {
      await input.fill(String(qty));
      await input.press('Tab');
      return;
    }
    await this.setQuantityForLine(0, qty);
  }
}

module.exports = { CartPage };
