import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { requireActiveUser, verifyToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { createReportSchema } from '../validators/schemas.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * POST /api/reports
 * Submits a post-publication report against a listing for administrator review.
 */
router.post(
  '/',
  verifyToken,
  requireActiveUser,
  validateBody(createReportSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const uid = req.auth.uid;
    const { listingId, reason, details } = req.validatedBody;

    const listingSnap = await db.collection('listings').doc(listingId).get();
    if (!listingSnap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Reported listing was not found.');
    }

    const existingReports = await db
      .collection('reports')
      .where('listingId', '==', listingId)
      .where('reporterId', '==', uid)
      .get();

    const hasOpen = existingReports.docs.some((doc) =>
      ['open', 'under_review'].includes(doc.data()?.status)
    );
    if (hasOpen) {
      throw new AppError(
        409,
        'DUPLICATE_REPORT',
        'You already have an open report for this listing.'
      );
    }

    const listing = listingSnap.data();
    const ref = db.collection('reports').doc();
    await ref.set({
      id: ref.id,
      listingId: listingSnap.id,
      listingTitle: listing.title,
      sellerId: listing.sellerId,
      reporterId: uid,
      reason,
      details,
      status: 'open',
      resolutionNote: null,
      reviewedBy: null,
      reviewedAt: null,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    const created = await ref.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

export default router;
