import { test, expect } from './fixtures';

test('wrong password gets no token', async ({ request }) => {
  const res = await request.post('/auth', { data: { username: 'admin', password: 'wrong' } });
  // The API answers 200 even here, so the body is what tells success from failure.
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ reason: 'Bad credentials' });
});

test('update without a token is refused and changes nothing', async ({ request, booking }) => {
  const res = await request.put(`/booking/${booking.id}`, { data: { ...booking.data, firstname: 'Hacker' } });
  expect(res.status()).toBe(403);

  const read = await request.get(`/booking/${booking.id}`);
  expect(await read.json()).toEqual(booking.data);
});

test('delete without a token is refused', async ({ request, booking }) => {
  const res = await request.delete(`/booking/${booking.id}`);
  expect(res.status()).toBe(403);

  const read = await request.get(`/booking/${booking.id}`);
  expect(read.status()).toBe(200);
});
