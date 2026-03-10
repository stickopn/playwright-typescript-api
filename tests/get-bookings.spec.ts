import { test, expect } from '@playwright/test';

test('GET /booking should return list of booking ids', async ({ request }) => {
  const response = await request.get('/booking');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);

  expect(body[0]).toHaveProperty('bookingid');
});