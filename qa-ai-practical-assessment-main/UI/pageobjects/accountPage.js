class AccountPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.email = page.locator('[data-test="email"]');
    this.profileLink = page.getByRole('link', { name: /profile/i });
    this.navSignIn = page.locator('[data-test="nav-sign-in"]');
  }

  async goto() {
    await this.page.goto('/account');
    if (await this.profileLink.count()) {
      await this.profileLink.first().click();
    }
  }

  async expectLoggedInAs(user) {
    const fullName = `${user.first_name} ${user.last_name}`;
    const userMenu = this.page.getByRole('button', { name: fullName });
    if (await userMenu.count()) {
      await userMenu.waitFor({ state: 'visible' });
      return;
    }
    await this.navSignIn.waitFor({ state: 'hidden', timeout: 15000 });
  }
}

module.exports = { AccountPage };
