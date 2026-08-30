const { test, expect } = require('@playwright/test');
const { POManager } = require('../../UI/pageobjects/POManager');
const { generateUniqueUser } = require('../../commonUtils/utils');

test.describe('UI-AC1 User Registration & Login', () => {
  test('TC-UI-01/02: register, log in, verify saved profile info @smoke', async ({ page }) => {
    const po = new POManager(page);
    const user = generateUniqueUser();

    const registerPage = po.getRegisterPage();
    await registerPage.goto();
    await registerPage.registerWith(user);
    await expect(page).toHaveURL(/login/);

    const loginPage = po.getLoginPage();
    await loginPage.loginAs(user.email, user.password);

    const accountPage = po.getAccountPage();
    await accountPage.expectLoggedInAs(user);
    if (await accountPage.firstName.count()) {
      await expect(accountPage.firstName).toHaveValue(user.first_name);
      await expect(accountPage.lastName).toHaveValue(user.last_name);
      await expect(accountPage.email).toHaveValue(user.email);
    } else {
      await expect(page.getByRole('button', { name: `${user.first_name} ${user.last_name}` })).toBeVisible();
    }
  });

  test('TC-UI-03: registering with an already-used email is rejected @regression', async ({ page }) => {
    const po = new POManager(page);
    const user = generateUniqueUser();

    const registerPage = po.getRegisterPage();
    await registerPage.goto();
    await registerPage.registerWith(user);
    await expect(page).toHaveURL(/login/);

    await registerPage.goto();
    await registerPage.registerWith(user, { expectSuccess: false });
    await expect(page).toHaveURL(/register/);
    await expect(registerPage.duplicateEmailMessage).toBeVisible();
  });

  test('TC-UI-04: login with incorrect password is rejected @regression', async ({ page }) => {
    const po = new POManager(page);
    const user = generateUniqueUser();

    const registerPage = po.getRegisterPage();
    await registerPage.goto();
    await registerPage.registerWith(user);

    const loginPage = po.getLoginPage();
    await loginPage.goto();
    await loginPage.loginAs(user.email, 'WrongPassword#1', { expectSuccess: false });
    await expect(loginPage.error).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });
});
