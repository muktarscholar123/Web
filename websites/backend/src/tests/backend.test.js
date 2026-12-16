import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';
import {
  createEnquirySchema,
  createListingSchema,
  createReportSchema,
  initProfileSchema,
  moderateListingSchema,
  updateProfileSchema,
} from '../validators/schemas.js';
import {
  sanitizeMultilineText,
  sanitizeText,
  validateOwnedAvatarUrl,
  validateOwnedStorageImages,
} from '../utils/sanitize.js';
import { requireActiveUser, requireAdmin } from '../middleware/auth.js';

test('sanitise utilities strip HTML tags and control characters', () => {
  assert.equal(sanitizeText('<script>alert(1)</script> Yellow Maize  '), 'alert(1) Yellow Maize');
  assert.equal(
    sanitizeMultilineText('<b>Line 1</b>\r\nLine 2'),
    'Line 1\nLine 2'
  );
});

test('initProfileSchema rejects client-supplied role or accountStatus fields', () => {
  assert.throws(() =>
    initProfileSchema.parse({
      displayName: 'Test User',
      role: 'admin',
    })
  );
  assert.throws(() =>
    updateProfileSchema.parse({
      displayName: 'Test User',
      accountStatus: 'active',
    })
  );
});

test('createListingSchema enforces price rules and strips unknown fields', () => {
  // Valid negotiable listing
  const negotiable = createListingSchema.parse({
    listingType: 'service',
    title: 'Commercial Grain Haulage Service',
    description: 'Reliable bulk grain transport between agricultural hubs and storage facilities.',
    categoryId: 'agro-logistics-haulage',
    priceType: 'negotiable',
    price: null,
    unit: 'Trip',
    location: { state: 'Kano', city: 'Kano' },
    images: [],
  });
  assert.equal(negotiable.price, null);

  // Rejects fixed listing with zero price
  assert.throws(() =>
    createListingSchema.parse({
      listingType: 'product',
      title: 'Dried Yellow Maize',
      description: 'Clean sun-dried yellow maize packed in 50kg polypropylene woven bags.',
      categoryId: 'grains-cereals',
      priceType: 'fixed',
      price: 0,
      unit: '50kg Bag',
      location: { state: 'Kaduna', city: 'Zaria' },
      images: [],
    })
  );

  // Rejects client-supplied sellerId or status spoofing
  assert.throws(() =>
    createListingSchema.parse({
      sellerId: 'spoofed-uid',
      status: 'active',
      listingType: 'product',
      title: 'Dried Yellow Maize',
      description: 'Clean sun-dried yellow maize packed in 50kg polypropylene woven bags.',
      categoryId: 'grains-cereals',
      priceType: 'fixed',
      price: 45000,
      unit: '50kg Bag',
      location: { state: 'Kaduna', city: 'Zaria' },
      images: [],
    })
  );
});

test('validateOwnedStorageImages blocks path traversal and foreign UIDs', () => {
  const valid = validateOwnedStorageImages(
    [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/demo-bucket/o/listings%2Fuser1%2Fabc%2Fphoto.jpg?alt=media',
        path: 'listings/user1/abc/photo.jpg',
        alt: 'Maize photo',
      },
    ],
    'user1',
    'listings',
    'demo-bucket'
  );
  assert.equal(valid.length, 1);

  assert.throws(() =>
    validateOwnedStorageImages(
      [
        {
          url: 'https://firebasestorage.googleapis.com/v0/b/demo-bucket/o/listings%2FotherUser%2Fabc%2Fphoto.jpg?alt=media',
          path: 'listings/otherUser/abc/photo.jpg',
        },
      ],
      'user1',
      'listings',
      'demo-bucket'
    )
  );

  assert.throws(() =>
    validateOwnedAvatarUrl('https://evil.example.com/avatar.jpg', 'user1', 'demo-bucket')
  );
});

test('createEnquirySchema, createReportSchema, and moderateListingSchema validate correctly', () => {
  const enquiry = createEnquirySchema.parse({
    listingId: 'listing_123',
    buyerName: 'Musa Trader',
    buyerEmail: 'musa@example.com',
    buyerPhone: '+234 803 123 4567',
    quantityRequested: 10,
    unit: 'Metric Tons',
    message: 'Please share current availability and delivery timeline.',
  });
  assert.equal(enquiry.buyerPhone, '+2348031234567');

  assert.throws(() =>
    createReportSchema.parse({
      listingId: 'listing_123',
      reason: 'fraud',
      details: 'short',
    })
  );

  const mod = moderateListingSchema.parse({
    status: 'suspended',
    reason: 'Suspected duplicate fraudulent listing reported by multiple buyers.',
  });
  assert.equal(mod.status, 'suspended');
});

test('requireAdmin and requireActiveUser enforce strict RBAC', () => {
  let errCaptured = null;
  requireAdmin(
    { auth: { uid: 'u1', isAdminClaim: false }, userProfile: { role: 'admin', accountStatus: 'active' } },
    {},
    (err) => {
      errCaptured = err;
    }
  );
  assert.equal(errCaptured?.statusCode, 403);

  errCaptured = null;
  requireAdmin(
    { auth: { uid: 'u1', isAdminClaim: true }, userProfile: { role: 'user', accountStatus: 'active' } },
    {},
    (err) => {
      errCaptured = err;
    }
  );
  assert.equal(errCaptured?.statusCode, 403);

  errCaptured = null;
  requireAdmin(
    { auth: { uid: 'a1', isAdminClaim: true }, userProfile: { role: 'admin', accountStatus: 'active' } },
    {},
    (err) => {
      errCaptured = err;
    }
  );
  assert.equal(errCaptured, undefined);

  errCaptured = null;
  requireActiveUser(
    { auth: { uid: 'u2' }, userProfile: { accountStatus: 'suspended' } },
    {},
    (err) => {
      errCaptured = err;
    }
  );
  assert.equal(errCaptured?.statusCode, 403);
});

test('Express app health check and auth-protected route rejection work end-to-end', async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const healthRes = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthBody = await healthRes.json();
    assert.equal(healthBody.success, true);
    assert.equal(healthBody.data.status, 'ok');

    // Protected route without Bearer token must return 401
    const unauthRes = await fetch(`http://127.0.0.1:${port}/api/listings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Unauthorized Listing' }),
    });
    assert.equal(unauthRes.status, 401);
    const unauthBody = await unauthRes.json();
    assert.equal(unauthBody.success, false);
    assert.equal(unauthBody.error.code, 'UNAUTHORIZED');

    // Admin route without token must return 401
    const adminRes = await fetch(`http://127.0.0.1:${port}/api/admin/overview`);
    assert.equal(adminRes.status, 401);

    // Unknown route returns structured 404
    const notFoundRes = await fetch(`http://127.0.0.1:${port}/api/does-not-exist`);
    assert.equal(notFoundRes.status, 404);
  } finally {
    server.close();
  }
});
