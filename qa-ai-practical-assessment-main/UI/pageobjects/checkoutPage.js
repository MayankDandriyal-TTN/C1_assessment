class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.editAddressButton = page.locator('app-address .float-end');
    this.proceedToPayment = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.confirmButton = page.locator('[data-test="finish"]');
    this.invoiceNumber = page.locator('[data-test="invoice-number"]');
  }

  async isProceedEnabled() {
    return this.proceedToPayment.isEnabled().catch(() => false);
  }

  async fillBillingAddress(address) {
    if (await this.isProceedEnabled()) return;

    if (await this.editAddressButton.isVisible().catch(() => false)) {
      await this.editAddressButton.click();
    }

    await this.postalCode.waitFor({ state: 'visible' });

    if (address.postal_code) await this.postalCode.fill(address.postal_code);
    if (address.house_number) {
      await this.houseNumber.click();
      await this.houseNumber.fill(address.house_number);
    }

    await this.houseNumber.press('Tab');
    await this.page.waitForTimeout(2000);

    if (!(await this.isProceedEnabled())) {
      if (address.street) await this.street.fill(address.street);
      if (address.city) await this.city.fill(address.city);
      if (address.state) await this.state.fill(address.state);
      if (address.house_number) await this.houseNumber.fill(address.house_number);
      await this.houseNumber.press('Tab');
      await this.page.waitForTimeout(1500);
    }
  }

  async proceedToPaymentStep() {
    await this.proceedToPayment.waitFor({ state: 'visible' });
    await this.page.waitForFunction(
      () => !document.querySelector('[data-test="proceed-3"]')?.disabled,
      null,
      { timeout: 30000 },
    );
    await this.proceedToPayment.click();
  }

  async selectCashOnDelivery() {
    await this.paymentMethodSelect.selectOption('cash-on-delivery');
  }

  /** Presses Confirm exactly once - used by the regression test that documents the quirk. */
  async confirmOnce() {
    await this.confirmButton.click();
  }

  /** Full happy-path confirm: the app may require multiple clicks to generate the invoice. */
  async confirmTwice() {
    for (let i = 0; i < 3; i += 1) {
      if (await this.invoiceNumber.isVisible().catch(() => false)) return;
      if (await this.page.getByText('Payment was successful').isVisible().catch(() => false) && i >= 1) return;
      await this.confirmButton.click();
    }
  }
}

module.exports = { CheckoutPage };
