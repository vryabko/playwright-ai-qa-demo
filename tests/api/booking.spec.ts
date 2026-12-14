import { test, expect, authHeader } from './fixtures';

// Restful Booker is a public API built for testing practice.
// Its odd status codes (201 for a delete, for example) are part of what we check.

// What every booking must look like: these keys only, these types, dates as YYYY-MM-DD.
// toEqual fails on a missing key, an extra key or a wrong type, so this works as a schema check
// without adding a schema library.
const isoDate = expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/);
const bookingSchema = {
  firstname: expect.any(String),
  lastname: expect.any(String),
  totalprice: expect.any(Number),
  depositpaid: expect.any(Boolean),
  bookingdates: { checkin: isoDate, checkout: isoDate },
  additionalneeds: expect.any(String),
};

test('create and read back a booking', async ({ request, booking }) => {
  const res = await request.get(`/booking/${booking.id}`);
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual(booking.data);
});

test('a booking matches the schema', async ({ request, booking }) => {
  const res = await request.get(`/booking/${booking.id}`);
  expect(await res.json()).toEqual(bookingSchema);
});

test('update a booking with PUT', async ({ request, token, booking }) => {
  const changed = { ...booking.data, firstname: 'Changed', totalprice: 250, depositpaid: false };

  const res = await request.put(`/booking/${booking.id}`, { data: changed, headers: authHeader(token) });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual(changed);

  const read = await request.get(`/booking/${booking.id}`);
  expect(await read.json()).toEqual(changed);
});

test('change one field with PATCH', async ({ request, token, booking }) => {
  const res = await request.patch(`/booking/${booking.id}`, {
    data: { totalprice: 999 },
    headers: authHeader(token),
  });
  expect(res.status()).toBe(200);
  // Only the price changes; every other field keeps its value.
  expect(await res.json()).toEqual({ ...booking.data, totalprice: 999 });
});

test('delete a booking', async ({ request, token, booking }) => {
  const res = await request.delete(`/booking/${booking.id}`, { headers: authHeader(token) });
  expect(res.status()).toBe(201); // Restful Booker answers a delete with 201 Created.

  const read = await request.get(`/booking/${booking.id}`);
  expect(read.status()).toBe(404);
});
