import { test, expect } from '@playwright/test';
import { bookingPayload } from '../utils/test-data';

test('DELETE /booking should remove booking', async ({ request }) => {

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

  // 3️⃣ brišemo booking
  const deleteResponse = await request.delete(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  expect(deleteResponse.status()).toBe(201);

  // 4️⃣ proveravamo da booking više ne postoji
  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(404);

});