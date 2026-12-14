import { test as base, expect } from '@playwright/test';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
};

// A unique last name per booking, so a leftover booking is easy to spot on the shared demo server.
export function newBooking(): Booking {
  return {
    firstname: 'Demo',
    lastname: `Run-${Date.now()}`,
    totalprice: 120,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
    additionalneeds: 'None',
  };
}

// Restful Booker takes the token as a cookie on PUT, PATCH and DELETE.
export const authHeader = (token: string) => ({ Cookie: `token=${token}` });

type Fixtures = {
  token: string;
  booking: { id: number; data: Booking };
};

export const test = base.extend<Fixtures>({
  // Logs in with the demo credentials Restful Booker publishes in its docs.
  token: async ({ request }, use) => {
    const res = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
    const { token } = await res.json();
    expect(token, 'POST /auth should return a token').toEqual(expect.any(String));
    await use(token);
  },

  // Each test gets its own booking, so tests can run in parallel without touching each other's data.
  // The code after use() runs once the test ends, pass or fail: it deletes the booking (our afterEach).
  booking: async ({ request, token }, use) => {
    const data = newBooking();
    const res = await request.post('/booking', { data });
    expect(res.status()).toBe(200);
    const { bookingid } = await res.json();

    await use({ id: bookingid, data });

    // The delete test has already removed it by now; then this call gets 405 and that is fine.
    await request.delete(`/booking/${bookingid}`, { headers: authHeader(token) });
  },
});

export { expect };
