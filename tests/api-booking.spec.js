const { test, expect } = require('@playwright/test');

test('API Checking', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking');
  expect(response.status()).toBe(200);
});

test('Checking booking data', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking');
  const data = await response.json();

  expect(Array.isArray(data)).toBe(true);
  expect(data.length).toBeGreaterThan(0);
});

test('post new booking data and verify it', async ({ request }) => {
  const bookingData = {
    firstname: "Alex",
    lastname: "Keset",
    totalprice: 950,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-08-01",
      checkout: "2026-08-05"
    },
    additionalneeds: "Breakslow"
  };

  // 1. POST — post new booking data
  const createResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData
  });
  expect(createResponse.status()).toBe(200);

  const createdBooking = await createResponse.json();
  const bookingId = createdBooking.bookingid; // Return booking ID from the response

  // 2. GET — get booking data by ID and verify it matches the original data
  const getResponse = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
  expect(getResponse.status()).toBe(200);

  const fetchedBooking = await getResponse.json();
  expect(fetchedBooking.firstname).toBe(bookingData.firstname);
  expect(fetchedBooking.lastname).toBe(bookingData.lastname);
});

test('update dan hapus booking pakai token', async ({ request }) => {
  // 1. Minta token dulu (login)
  const authResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: { username: "admin", password: "password123" }
  });
  const { token } = await authResponse.json();

  // 2. Bikin booking baru dulu (kayak sebelumnya)
  const createResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: {
      firstname: "Jane",
      lastname: "Smith",
      totalprice: 200,
      depositpaid: false,
      bookingdates: { checkin: "2026-09-01", checkout: "2026-09-03" }
    }
  });
  const { bookingid } = await createResponse.json();

  // 3. UPDATE — ubah nama depan, pakai token sebagai "kartu akses"
  const updateResponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
    headers: { Cookie: `token=${token}` },
    data: {
      firstname: "Janet",
      lastname: "Smith",
      totalprice: 200,
      depositpaid: false,
      bookingdates: { checkin: "2026-09-01", checkout: "2026-09-03" }
    }
  });
  expect(updateResponse.status()).toBe(200);
  const updatedBooking = await updateResponse.json();
  expect(updatedBooking.firstname).toBe("Janet");

  // 4. DELETE — hapus booking itu, pakai token juga
  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
    headers: { Cookie: `token=${token}` }
  });
  expect(deleteResponse.status()).toBe(201);
});