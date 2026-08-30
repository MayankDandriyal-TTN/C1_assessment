const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../API/pageobjects/authApi');
const { CartApi } = require('../../API/pageobjects/cartApi');
const { InvoiceApi } = require('../../API/pageobjects/invoiceApi');
const { generateUniqueUser, validInvoicePayload } = require('../../commonUtils/utils');

// AC2: Product Selection & Invoice Generation

async function setupAuthenticatedCartWithProduct(request) {
  const authApi = new AuthApi(request);
  const cartApi = new CartApi(request);
  const user = generateUniqueUser();

  await authApi.register(user);
  const loginRes = await authApi.login(user.email, user.password);
  const { access_token: token } = await loginRes.json();

  const productsRes = await cartApi.getProducts();
  const products = await productsRes.json();
  const firstProductId = (products.data ?? products)[0].id;

  const cartRes = await cartApi.createCart(token);
  const cart = await cartRes.json();

  await cartApi.addProduct(cart.id, firstProductId, 1, token);

  return { token, cartId: cart.id };
}

test.describe('API-AC2 Product Selection & Invoice Generation', () => {
  test('API-AC2-01/02/03: retrieve products, build cart, generate invoice @smoke', async ({ request }) => {
    const cartApi = new CartApi(request);
    const invoiceApi = new InvoiceApi(request);

    const productsRes = await cartApi.getProducts();
    expect(productsRes.status()).toBe(200);

    const { token, cartId } = await setupAuthenticatedCartWithProduct(request);

    const cartCheck = await cartApi.getCart(cartId, token);
    expect(cartCheck.status()).toBe(200);
    const cartBody = await cartCheck.json();
    expect(
      cartBody.cart_items?.length ?? cartBody.cart_products?.length ?? cartBody.items?.length ?? 0,
    ).toBeGreaterThan(0);

    const invoiceRes = await invoiceApi.generateInvoice(validInvoicePayload(cartId), token);
    expect(invoiceRes.status(), 'invoice generation should succeed with a valid payload').toBeLessThan(300);
    const invoiceBody = await invoiceRes.json();
    expect(invoiceBody.id ?? invoiceBody.invoice_id).toBeTruthy();
  });

  test('API-AC2-04: invoice generation rejects missing required billing field @regression', async ({ request }) => {
    const invoiceApi = new InvoiceApi(request);
    const { token, cartId } = await setupAuthenticatedCartWithProduct(request);

    const payload = validInvoicePayload(cartId);
    delete payload.billing_country;

    const res = await invoiceApi.generateInvoice(payload, token);
    expect(res.status(), 'missing required billing field must be rejected').toBeGreaterThanOrEqual(400);
  });

  test('API-AC2-05: invoice generation rejects an invalid cart_id @regression', async ({ request }) => {
    const invoiceApi = new InvoiceApi(request);
    const { token } = await setupAuthenticatedCartWithProduct(request);

    const payload = validInvoicePayload('non-existent-cart-id');
    const res = await invoiceApi.generateInvoice(payload, token);
    expect(res.status(), 'invalid cart_id must be rejected').toBeGreaterThanOrEqual(400);
  });
});
