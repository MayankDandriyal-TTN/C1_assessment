const { faker } = require('@faker-js/faker');

/**
 * Generates a unique registered-user payload for both UI and API tests,
 * so runs never collide on "email already in use".
 */
function generateUniqueUser() {
  const stamp = Date.now();
  return {
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: `qa.assessment+${stamp}@test.com`,
    password: 'Z98nb7k6939z@123',
    dob: '2002-01-09',
    phone: '9140077620',
    address: {
      country: 'IN',
      postal_code: '226022',
      house_number: '76',
      street: 'Main Street',
      city: 'Lucknow',
      state: 'UP',
    },
  };
}

/** Static dataset from the recorded user flow, with a unique email per run. */
function getRecordedUserDataset() {
  const stamp = Date.now();
  return {
    first_name: 'Zubair',
    last_name: 'Ahmed',
    email: `qa.assessment+${stamp}@test.com`,
    password: 'Z98nb7k6939z@123',
    dob: '2002-01-09',
    phone: '9140077620',
    address: {
      country: 'IN',
      postal_code: '226022',
      house_number: '76',
      street: 'Main Street',
      city: 'Lucknow',
      state: 'UP',
    },
  };
}

function validInvoicePayload(cartId) {
  return {
    billing_street: 'Zoey Shore',
    billing_city: 'Hesselbury',
    billing_state: 'Florida',
    billing_country: 'TG',
    billing_postal_code: '1234AA',
    payment_method: 'cash-on-delivery',
    cart_id: cartId,
    payment_details: {},
  };
}

module.exports = { generateUniqueUser, getRecordedUserDataset, validInvoicePayload };
