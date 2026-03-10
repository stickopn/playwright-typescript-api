import { test, expect } from '@playwright/test';
import { bookingPayload } from '../utils/test-data';

test('POST /booking should create a new booking', async ({ request }) => {
  const response = await request.post('/booking', {
    data: bookingPayload
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveProperty('bookingid');
  expect(body).toHaveProperty('booking');

  expect(body.booking.firstname).toBe(bookingPayload.firstname);
  expect(body.booking.lastname).toBe(bookingPayload.lastname);
  expect(body.booking.totalprice).toBe(bookingPayload.totalprice);
  expect(body.booking.depositpaid).toBe(bookingPayload.depositpaid);
  expect(body.booking.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);
  expect(body.booking.bookingdates.checkout).toBe(bookingPayload.bookingdates.checkout);
  expect(body.booking.additionalneeds).toBe(bookingPayload.additionalneeds);
});