import { test, expect } from '@playwright/test';
import { bookingPayload } from '../utils/test-data';

test('PUT /booking should update booking data', async ({ request }) => {

  // 1️⃣ kreiramo booking
  const createResponse = await request.post('/booking', {
    data: bookingPayload
  });

  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  expect(createResponse.status()).toBe(200);

  // 2️⃣ dobijamo auth token
  const authResponse = await request.post('/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  const authBody = await authResponse.json();
  const token = authBody.token;

  expect(authResponse.status()).toBe(200);

  // 3️⃣ pripremamo update payload
  const updatedBooking = {
    firstname: 'Updated',
    lastname: 'User',
    totalprice: 200,
    depositpaid: false,
    bookingdates: {
      checkin: '2026-04-01',
      checkout: '2026-04-05'
    },
    additionalneeds: 'Lunch'
  };

  // 4️⃣ update booking
  const updateResponse = await request.put(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    },
    data: updatedBooking
  });

  expect(updateResponse.status()).toBe(200);

  const updateBody = await updateResponse.json();

  expect(updateBody.firstname).toBe(updatedBooking.firstname);
  expect(updateBody.lastname).toBe(updatedBooking.lastname);
  expect(updateBody.totalprice).toBe(updatedBooking.totalprice);
  expect(updateBody.depositpaid).toBe(updatedBooking.depositpaid);
});