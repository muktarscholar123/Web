import { Router } from 'express';
import { FieldValue, getBucket, getDb } from '../config/firebaseAdmin.js';
import { env } from '../config/env.js';
import { optionalAuth, requireActiveUser, verifyToken } from '../middleware/auth.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import {
  createListingSchema,
  listingQuerySchema,
  listingStatusSchema,
  updateListingSchema,
} from '../validators/schemas.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import {
  buildSearchTokens,
  serializeFirestoreData,
  validateOwnedStorageImages,
} from '../utils/sanitize.js';

const router = Router();

/**
 * GET /api/listings
 * Public guest-accessible browsing of active marketplace listings.
 */
router.get(
  '/',
  validateQuery(listingQuerySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { type, categoryId, q, state, sort, limit } = req.validatedQuery;

    let query = db.collection('listings').where('status', '==', 'active');
    if (type !== 'all') {
      query = query.where('listingType', '==', type);
    }
    if (categoryId) {
      query = query.where('categoryId', '==', categoryId);
    }

    const snap = await query.limit(120).get();
    let listings = snap.docs.map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }));

    if (state) {
      const normalizedState = state.toLowerCase();
      listings = listings.filter((item) =>
        String(item.location?.state || '').toLowerCase().includes(normalizedState)
      );
    }

    if (q) {
      const normalizedQ = q.toLowerCase();
      listings = listings.filter((item) => {
        const haystack = [
          item.title,
          item.description,
          item.categoryName,
          item.location?.state,
          item.location?.city,
          item.sellerSnapshot?.displayName,
          item.sellerSnapshot?.businessName,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedQ);
      });
    }

    if (sort === 'price_asc') {
      listings.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sort === 'price_desc') {
      listings.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else {
      listings.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    }

    const sliced = listings.slice(0, limit);

    return res.json({
      success: true,
      data: sliced,
      meta: { count: sliced.length, totalMatched: listings.length },
    });
  })
);

/**
 * GET /api/listings/mine
 * Returns all listings owned by the authenticated user.
 */
router.get(
  '/mine',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('listings')
      .where('sellerId', '==', req.auth.uid)
      .get();

    const listings = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .filter((item) => item.status !== 'removed')
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: listings,
      meta: { count: listings.length },
    });
  })
);

/**
 * GET /api/listings/:id
 * Publicly returns active listings; returns inactive/suspended listings only to owner or verified admin.
 */
router.get(
  '/:id',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('listings').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not found.');
    }

    const data = snap.data();
    const isOwner = Boolean(req.auth?.uid && data.sellerId === req.auth.uid);
    const isAdmin = Boolean(req.auth?.isAdminClaim && req.userProfile?.role === 'admin');

    if (data.status !== 'active' && !isOwner && !isAdmin) {
      throw new AppError(404, 'LISTING_NOT_AVAILABLE', 'This listing is not currently available.');
    }

    if (data.status === 'active' && !isOwner) {
      ref.update({ viewsCount: FieldValue.increment(1) }).catch(() => {});
    }

    return res.json({
      success: true,
      data: serializeFirestoreData({ id: snap.id, ...data }),
    });
  })
);

/**
 * POST /api/listings
 * Open Marketplace: any authenticated, active user can publish immediately (status: 'active').
 * No administrator approval is required before publication.
 */
router.post(
  '/',
  verifyToken,
  requireActiveUser,
  validateBody(createListingSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const body = req.validatedBody;

    const categorySnap = await db.collection('categories').doc(body.categoryId).get();
    if (!categorySnap.exists || categorySnap.data()?.isActive === false) {
      throw new AppError(400, 'INVALID_CATEGORY', 'Selected category does not exist or is inactive.');
    }
    const categoryName = categorySnap.data().name;

    const validatedImages = validateOwnedStorageImages(
      body.images,
      uid,
      'listings',
      env.firebase.storageBucket
    );

    const profile = req.userProfile || {};
    const sellerSnapshot = {
      displayName: profile.displayName || req.auth.email.split('@')[0] || 'Marketplace Seller',
      businessName: profile.businessName || '',
      photoURL: profile.photoURL || null,
      whatsappNumber: profile.whatsappNumber || null,
    };

    const ref = db.collection('listings').doc();
    const listingDoc = {
      id: ref.id,
      sellerId: uid, // Derived strictly from verified Firebase ID token
      sellerSnapshot,
      listingType: body.listingType,
      title: body.title,
      description: body.description,
      categoryId: body.categoryId,
      categoryName,
      priceType: body.priceType,
      price: body.priceType === 'negotiable' ? null : body.price,
      currency: body.currency,
      unit: body.unit,
      quantityAvailable: body.quantityAvailable,
      location: body.location,
      images: validatedImages,
      searchTokens: buildSearchTokens({
        title: body.title,
        categoryName,
        description: body.description,
        location: body.location,
      }),
      status: 'active', // Published immediately without pre-approval
      moderationNote: null,
      moderatedBy: null,
      moderatedAt: null,
      viewsCount: 0,
      enquiriesCount: 0,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await ref.set(listingDoc);
    const createdSnap = await ref.get();

    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: createdSnap.id, ...createdSnap.data() }),
    });
  })
);

/**
 * PATCH /api/listings/:id
 * Allows sellers to edit only their own listings.
 */
router.patch(
  '/:id',
  verifyToken,
  requireActiveUser,
  validateBody(updateListingSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const ref = db.collection('listings').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not found.');
    }

    const existing = snap.data();
    if (existing.sellerId !== uid) {
      throw new AppError(403, 'FORBIDDEN', 'You can only edit your own listings.');
    }
    if (existing.status === 'removed') {
      throw new AppError(400, 'LISTING_REMOVED', 'Removed listings cannot be edited.');
    }

    const body = req.validatedBody;
    const updates = { ...body };

    if (body.categoryId) {
      const catSnap = await db.collection('categories').doc(body.categoryId).get();
      if (!catSnap.exists || catSnap.data()?.isActive === false) {
        throw new AppError(400, 'INVALID_CATEGORY', 'Selected category does not exist or is inactive.');
      }
      updates.categoryName = catSnap.data().name;
    }

    if (body.images) {
      updates.images = validateOwnedStorageImages(
        body.images,
        uid,
        'listings',
        env.firebase.storageBucket
      );
    }

    if (body.priceType === 'negotiable') {
      updates.price = null;
    }

    updates.searchTokens = buildSearchTokens({
      title: updates.title ?? existing.title,
      categoryName: updates.categoryName ?? existing.categoryName,
      description: updates.description ?? existing.description,
      location: updates.location ?? existing.location,
    });
    updates.updatedAt = FieldValue.serverTimestamp();

    await ref.update(updates);
    const updatedSnap = await ref.get();

    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updatedSnap.id, ...updatedSnap.data() }),
    });
  })
);

/**
 * PATCH /api/listings/:id/status
 * Allows sellers to deactivate or reactivate their own listings.
 * Blocks self-reactivation if an administrator suspended the listing.
 */
router.patch(
  '/:id/status',
  verifyToken,
  requireActiveUser,
  validateBody(listingStatusSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const ref = db.collection('listings').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not found.');
    }

    const existing = snap.data();
    if (existing.sellerId !== uid) {
      throw new AppError(403, 'FORBIDDEN', 'You can only manage status for your own listings.');
    }

    if (existing.status === 'suspended' || existing.status === 'removed') {
      throw new AppError(
        403,
        'LISTING_MODERATED',
        'This listing was moderated by an administrator and cannot be reactivated directly.'
      );
    }

    await ref.update({
      status: req.validatedBody.status,
      updatedAt: FieldValue.serverTimestamp(),
    });

    const updatedSnap = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updatedSnap.id, ...updatedSnap.data() }),
    });
  })
);

/**
 * DELETE /api/listings/:id
 * Allows sellers to permanently delete their own listings and clean up Storage images.
 */
router.delete(
  '/:id',
  verifyToken,
  requireActiveUser,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const ref = db.collection('listings').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not found.');
    }

    const existing = snap.data();
    if (existing.sellerId !== uid) {
      throw new AppError(403, 'FORBIDDEN', 'You can only delete your own listings.');
    }

    // Best-effort cleanup of seller-owned Storage images
    if (Array.isArray(existing.images) && existing.images.length > 0 && env.firebase.storageBucket) {
      try {
        const bucket = getBucket();
        await Promise.allSettled(
          existing.images
            .filter((img) => typeof img.path === 'string' && img.path.startsWith(`listings/${uid}/`))
            .map((img) => bucket.file(img.path).delete({ ignoreNotFound: true }))
        );
      } catch {
        // Do not fail Firestore delete if Storage cleanup fails
      }
    }

    await ref.delete();
    return res.json({
      success: true,
      data: { id: req.params.id, deleted: true },
    });
  })
);

export default router;
