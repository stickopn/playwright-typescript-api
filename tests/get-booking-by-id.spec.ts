import { test, expect } from '@playwright/test';

test('GET /booking/{id} should return booking details', async ({ request }) => {

  // prvo uzimamo sve bookinge
  const bookingsResponse = await request.get('/booking');

  expect(bookingsResponse.status()).toBe(200);

  const bookings = await bookingsResponse.json();

  // uzimamo prvi booking id
  const bookingId = bookings[0].bookingid;

  // sada pozivamo drugi endpoint
  const bookingResponse = await request.get(`/booking/${bookingId}`);

  expect(bookingResponse.status()).toBe(200);

  const body = await bookingResponse.json();

  // validacija response body
  expect(body).toHaveProperty('firstname');
  expect(body).toHaveProperty('lastname');
  expect(body).toHaveProperty('totalprice');
  expect(body).toHaveProperty('depositpaid');
  expect(body).toHaveProperty('bookingdates');

  expect(body.bookingdates).toHaveProperty('checkin');
  expect(body.bookingdates).toHaveProperty('checkout');

});