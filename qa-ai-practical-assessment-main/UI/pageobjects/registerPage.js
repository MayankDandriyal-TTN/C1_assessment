const { WebUtils } = require('../utilities/webUtils');

class RegisterPage {
  constructor(page) {
    this.page = page;
    this.web = new WebUtils(page);
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.dob = page.locator('[data-test="dob"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.phone = page.locator('[data-test="phone"]');
    this.registerButton = page.locator('[data-test="register-submit"]');
    this.registerError = page.locator('[data-test="register-error"]');
    this.duplicateEmailMessage = page.getByText(/already exists/i);
  }

  async goto() {
    await this.web.goto('/auth/register');
    await this.page.waitForURL(/register/);
    await this.firstName.waitFor({ state: 'visible', timeout: 20000 });
  }

  async registerWith(user, { expectSuccess = true } = {}) {
    await this.firstName.waitFor({ state: 'visible', timeout: 20000 });
    await this.firstName.fill(user.first_name);
    await this.lastName.fill(user.last_name);
    await this.dob.fill(user.dob);
    await this.country.selectOption(user.address.country);
    await this.postalCode.fill(user.address.postal_code);
    await this.houseNumber.fill(user.address.house_number);
    if (user.address.street) await this.street.fill(user.address.street);
    if (user.address.city) await this.city.fill(user.address.city);
    if (user.address.state) await this.state.fill(user.address.state);
    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.registerButton.click();
    if (expectSuccess) {
      await this.page.waitForURL(/login/, { timeout: 15000 });
    }
  }
}

module.exports = { RegisterPage };
