import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { verifyToken } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * GET /api/favourites
 * Returns authenticated user's saved listings only.
 */
router.get(
  '/',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('favourites')
      .where('userId', '==', req.auth.uid)
      .get();

    const favourites = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: favourites,
      meta: { count: favourites.length },
    });
  })
);

/**
 * POST /api/favourites/:listingId
 * Saves an active listing to authenticated user's favourites.
 */
router.post(
  '/:listingId',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const { listingId } = req.params;

    const listingSnap = await db.collection('listings').doc(listingId).get();
    if (!listingSnap.exists || listingSnap.data()?.status !== 'active') {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not available to favourite.');
    }

    const listing = listingSnap.data();
    const favId = `${uid}_${listingId}`;
    const favRef = db.collection('favourites').doc(favId);

    await favRef.set({
      userId: uid,
      listingId,
      listingTitle: listing.title,
      listingCategory: listing.categoryName || '',
      listingType: listing.listingType || 'product',
      listingImage: listing.images?.[0]?.url || null,
      listingPrice: listing.price ?? null,
      listingPriceType: listing.priceType || 'negotiable',
      listingCurrency: listing.currency || 'NGN',
      listingUnit: listing.unit || '',
      listingLocation: listing.location || null,
      createdAt: FieldValue.serverTimestamp(),
    });

    const created = await favRef.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * DELETE /api/favourites/:listingId
 * Removes a saved listing from authenticated user's favourites.
 */
router.delete(
  '/:listingId',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const favId = `${req.auth.uid}_${req.params.listingId}`;
    await db.collection('favourites').doc(favId).delete();
    return res.json({
      success: true,
      data: { listingId: req.params.listingId, removed: true },
    });
  })
);

export default router;
