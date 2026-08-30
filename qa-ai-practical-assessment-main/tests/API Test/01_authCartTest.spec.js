const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../API/pageobjects/authApi');
const { CartApi } = require('../../API/pageobjects/cartApi');
const { generateUniqueUser } = require('../../commonUtils/utils');

// AC1: User Authentication & Cart Creation

test.describe('API-AC1 User Authentication & Cart Creation', () => {
  test('API-AC1-01/02/03: register, login, obtain token, create cart @smoke', async ({ request }) => {
    const authApi = new AuthApi(request);
    const cartApi = new CartApi(request);
    const user = generateUniqueUser();

    const registerRes = await authApi.register(user);
    expect(registerRes.status(), 'registration should succeed').toBeLessThan(300);

    const loginRes = await authApi.login(user.email, user.password);
    expect(loginRes.status(), 'login should succeed').toBe(200);
    const loginBody = await loginRes.json();
    expect(loginBody).toHaveProperty('access_token');
    const token = loginBody.access_token;

    const cartRes = await cartApi.createCart(token);
    expect(cartRes.status(), 'cart creation should succeed').toBeLessThan(300);
    const cartBody = await cartRes.json();
    expect(cartBody.id).toBeTruthy();
  });

  test('API-AC1-04: registering a duplicate email is rejected @regression', async ({ request }) => {
    const authApi = new AuthApi(request);
    const user = generateUniqueUser();

    const first = await authApi.register(user);
    expect(first.status()).toBeLessThan(300);

    const duplicate = await authApi.register(user);
    expect(duplicate.status(), 'duplicate email must not be accepted').toBeGreaterThanOrEqual(400);
  });

  test('API-AC1-05: login with wrong password is rejected @regression', async ({ request }) => {
    const authApi = new AuthApi(request);
    const user = generateUniqueUser();
    await authApi.register(user);

    const badLogin = await authApi.login(user.email, 'WrongPassword#1');
    expect(badLogin.status(), 'wrong password must not return a token').toBeGreaterThanOrEqual(400);
  });
});
