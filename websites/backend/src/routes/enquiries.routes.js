import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { optionalAuth, verifyToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { createEnquirySchema, enquiryStatusSchema } from '../validators/schemas.js';
import { createNotification } from '../services/notificationService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * POST /api/enquiries
 * Buyers (guest or authenticated) can send an enquiry for any active listing.
 */
router.post(
  '/',
  optionalAuth,
  validateBody(createEnquirySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const body = req.validatedBody;
    const listingRef = db.collection('listings').doc(body.listingId);
    const listingSnap = await listingRef.get();

    if (!listingSnap.exists || listingSnap.data()?.status !== 'active') {
      throw new AppError(404, 'LISTING_NOT_AVAILABLE', 'Cannot submit enquiry for an unavailable listing.');
    }

    const listing = listingSnap.data();
    const enquiryRef = db.collection('enquiries').doc();
    const enquiryDoc = {
      id: enquiryRef.id,
      listingId: listingSnap.id,
      listingTitle: listing.title,
      sellerId: listing.sellerId,
      buyerId: req.auth?.uid || null,
      buyerName: body.buyerName,
      buyerEmail: body.buyerEmail,
      buyerPhone: body.buyerPhone,
      quantityRequested: body.quantityRequested,
      unit: body.unit || listing.unit || '',
      message: body.message,
      status: 'new',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await enquiryRef.set(enquiryDoc);
    await listingRef.update({ enquiriesCount: FieldValue.increment(1) });

    await createNotification({
      userId: listing.sellerId,
      type: 'new_enquiry',
      title: `New enquiry for ${listing.title}`,
      message: `${body.buyerName} sent an enquiry regarding "${listing.title}".`,
      relatedEntityType: 'enquiry',
      relatedEntityId: enquiryRef.id,
    });

    const created = await enquiryRef.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * GET /api/enquiries/received
 * Returns private enquiries received for the authenticated seller's listings only.
 */
router.get(
  '/received',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('enquiries')
      .where('sellerId', '==', req.auth.uid)
      .get();

    const enquiries = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: enquiries,
      meta: { count: enquiries.length },
    });
  })
);

/**
 * GET /api/enquiries/sent
 * Returns private enquiries sent by the authenticated buyer only.
 */
router.get(
  '/sent',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('enquiries')
      .where('buyerId', '==', req.auth.uid)
      .get();

    const enquiries = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: enquiries,
      meta: { count: enquiries.length },
    });
  })
);

/**
 * PATCH /api/enquiries/:id/status
 * Allows only the listing's seller to update enquiry status (read, replied, closed).
 */
router.patch(
  '/:id/status',
  verifyToken,
  validateBody(enquiryStatusSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('enquiries').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
    }

    if (snap.data().sellerId !== req.auth.uid) {
      throw new AppError(403, 'FORBIDDEN', 'You can only update enquiries for your own listings.');
    }

    await ref.update({
      status: req.validatedBody.status,
      updatedAt: FieldValue.serverTimestamp(),
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

export default router;
