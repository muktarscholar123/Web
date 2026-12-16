import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';
import {
  categorySchema,
  createEnquirySchema,
  createQuoteSchema,
  productSchema,
  serviceSchema,
  siteContentSchema,
} from '../validators/schemas.js';
import {
  sanitizeText,
  slugify,
  validateCompanyImages,
} from '../utils/sanitize.js';
import { assertAdminClaims } from '../middleware/auth.js';
import { generateQuoteReference } from '../services/referenceService.js';

test('sanitise, slugify, and quote reference generator work reliably', () => {
  assert.equal(sanitizeText('<script>bad()</script> Yellow Maize  '), 'bad() Yellow Maize');
  assert.equal(slugify('Grains & Cereals (Bulk)!'), 'grains-cereals-bulk');

  const ref1 = generateQuoteReference(new Date('2026-12-16T00:00:00Z'));
  const ref2 = generateQuoteReference(new Date('2026-12-16T00:00:00Z'));
  assert.match(ref1, /^MUK-QT-20261216-[0-9A-F]{4}$/);
  assert.match(ref2, /^MUK-QT-20261216-[0-9A-F]{4}$/);
});

test('product, service, and category schemas validate and block unexpected fields', () => {
  const prod = productSchema.parse({
    name: 'Yellow Maize (Corn)',
    shortDescription: 'Clean dried yellow maize kernels for commercial milling.',
    fullDescription: 'High quality dried yellow maize suitable for bulk grain buyers and feed mills.',
    category: 'Grains',
    availabilityStatus: 'available',
    images: [{ url: '/images/commodity-maize.jpg', alt: 'Yellow maize' }],
  });
  assert.equal(prod.isPublished, true);

  assert.throws(() =>
    productSchema.parse({
      name: 'Spoofed Product',
      shortDescription: 'Valid short description text here.',
      fullDescription: 'Valid full description text here for test.',
      category: 'Grains',
      sellerId: 'third-party-seller', // must be rejected by strict schema
    })
  );

  const svc = serviceSchema.parse({
    name: 'Agricultural Sourcing',
    shortDescription: 'Structured sourcing for commercial buyers across agricultural commodities.',
    fullDescription: 'Detailed description of agricultural sourcing capabilities and inspection workflow.',
    processSteps: ['Review specifications', 'Confirm availability'],
    benefits: ['Clear specifications'],
  });
  assert.equal(svc.name, 'Agricultural Sourcing');

  const cat = categorySchema.parse({ kind: 'product', name: 'Grains & Cereals' });
  assert.equal(cat.kind, 'product');
});

test('validateCompanyImages accepts bundled /images/ and Firebase Storage URLs, rejects arbitrary hosts', () => {
  const local = validateCompanyImages([{ url: '/images/commodity-maize.jpg', alt: 'Maize' }], 'products');
  assert.equal(local[0].url, '/images/commodity-maize.jpg');

  const storage = validateCompanyImages(
    [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/my-bucket/o/products%2Fmaize%2Fimg.jpg?alt=media',
        path: 'products/maize/img.jpg',
        alt: 'Maize',
      },
    ],
    'products',
    'my-bucket'
  );
  assert.equal(storage.length, 1);

  assert.throws(() =>
    validateCompanyImages([{ url: 'https://evil.example.com/bad.jpg', path: 'products/x/bad.jpg' }], 'products', 'my-bucket')
  );
  assert.throws(() =>
    validateCompanyImages(
      [{ url: 'https://firebasestorage.googleapis.com/v0/b/my-bucket/o/other%2Fimg.jpg', path: 'services/x/img.jpg' }],
      'products',
      'my-bucket'
    )
  );
});

test('enquiry, quote, and siteContent schemas enforce validation rules', () => {
  const enquiry = createEnquirySchema.parse({
    enquiryType: 'product',
    customerName: 'Amina Musa',
    email: 'amina@example.com',
    phone: '+234 800 123 4567',
    subject: 'Enquiry about Yellow Maize',
    itemOfInterest: 'Yellow Maize (Corn)',
    message: 'Please share packaging options and current lead times.',
  });
  assert.equal(enquiry.phone, '+2348001234567');

  const quote = createQuoteSchema.parse({
    fullName: 'Ibrahim Buyer',
    organization: 'Northern Mills Ltd',
    email: 'ibrahim@example.com',
    phone: '+234 801 222 3333',
    itemRequested: 'Yellow Maize (Corn)',
    quantity: 50,
    unit: 'Metric Tons',
    deliveryLocation: 'Kano Industrial Estate',
    preferredTimeframe: 'Within 3 weeks',
    additionalRequirements: 'Packed in 50kg woven bags.',
  });
  assert.equal(quote.quantity, 50);

  assert.throws(() =>
    createQuoteSchema.parse({
      fullName: 'Ibrahim Buyer',
      email: 'bad-email',
      phone: '123',
      itemRequested: 'Yellow Maize',
      quantity: -5,
      unit: 'Metric Tons',
      deliveryLocation: 'Kano',
    })
  );

  const content = siteContentSchema.parse({
    companyName: 'MUKSAFAL Agric & Trading',
    contact: { whatsappNumber: '+234 800 111 2222' },
  });
  assert.equal(content.contact.whatsappNumber, '2348001112222');
});

test('assertAdminClaims requires BOTH admin custom claim AND active administrators record', () => {
  assert.throws(() => assertAdminClaims({ isAdminClaim: false, adminRecord: { isActive: true } }));
  assert.throws(() => assertAdminClaims({ isAdminClaim: true, adminRecord: null }));
  assert.throws(() => assertAdminClaims({ isAdminClaim: true, adminRecord: { isActive: false } }));
  assert.equal(assertAdminClaims({ isAdminClaim: true, adminRecord: { isActive: true } }), true);
});

test('Express HTTP routes enforce admin auth and return clean status codes', async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(health.status, 200);
    const healthJson = await health.json();
    assert.equal(healthJson.data.service, 'muksafal-company-api');

    // Admin routes without token must fail with 401
    for (const [method, url] of [
      ['POST', '/api/products'],
      ['POST', '/api/services'],
      ['POST', '/api/categories'],
      ['GET', '/api/enquiries'],
      ['GET', '/api/quotes'],
      ['PUT', '/api/site-content'],
      ['GET', '/api/admin/dashboard'],
      ['GET', '/api/admin/profile'],
    ]) {
      const res = await fetch(`http://127.0.0.1:${port}${url}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' ? undefined : JSON.stringify({}),
      });
      assert.equal(res.status, 401, `Expected 401 on ${method} ${url}, got ${res.status}`);
    }

    // Invalid enquiry payload returns 400 VALIDATION_ERROR even before Firestore call
    const badEnquiry = await fetch(`http://127.0.0.1:${port}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName: 'A', email: 'invalid' }),
    });
    assert.equal(badEnquiry.status, 400);
    const badJson = await badEnquiry.json();
    assert.equal(badJson.error.code, 'VALIDATION_ERROR');
  } finally {
    server.close();
  }
});
