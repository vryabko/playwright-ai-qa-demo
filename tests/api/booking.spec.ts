import { test, expect } from '@playwright/test';

// Restful Booker is a public API built for testing practice.
test('create and read back a booking', async ({ request }) => {
  const create = await request.post('/booking', {
    data: {
      firstname: 'Demo',
      lastname: `Run-${Date.now()}`,
      totalprice: 120,
      depositpaid: true,
      bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
      additionalneeds: 'None',
    },
  });
  expect(create.ok()).toBeTruthy();
  const { bookingid, booking } = await create.json();

  const read = await request.get(`/booking/${bookingid}`);
  expect(read.ok()).toBeTruthy();
  expect(await read.json()).toMatchObject(booking);
});

// TODO (Claude Code): auth token fixture, update, delete in afterEach, schema check.
