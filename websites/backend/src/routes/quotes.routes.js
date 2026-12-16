import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { createQuoteSchema, updateQuoteSchema } from '../validators/schemas.js';
import { generateQuoteReference } from '../services/referenceService.js';
import { recordAdminLog } from '../services/auditService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * POST /api/quotes (Public, rate-limited)
 * Stores a quotation request in Cloud Firestore `quoteRequests` and returns a unique reference number.
 */
router.post(
  '/',
  validateBody(createQuoteSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const body = req.validatedBody;
    const ref = db.collection('quoteRequests').doc();
    const referenceNumber = generateQuoteReference();

    await ref.set({
      id: ref.id,
      referenceNumber,
      fullName: body.fullName,
      organization: body.organization,
      email: body.email,
      phone: body.phone,
      itemRequested: body.itemRequested,
      quantity: body.quantity,
      unit: body.unit,
      deliveryLocation: body.deliveryLocation,
      preferredTimeframe: body.preferredTimeframe,
      additionalRequirements: body.additionalRequirements,
      status: 'New',
      followUpNotes: '',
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

/**
 * GET /api/quotes (Admin only)
 */
router.get(
  '/',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db.collection('quoteRequests').get();
    let items = snap.docs.map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }));

    const status = String(req.query.status || '').trim();
    const q = String(req.query.q || '').trim().toLowerCase();

    if (status && status !== 'All') {
      items = items.filter((item) => item.status === status);
    }
    if (q) {
      items = items.filter((item) =>
        `${item.referenceNumber} ${item.fullName} ${item.organization} ${item.email} ${item.itemRequested} ${item.deliveryLocation}`
          .toLowerCase()
          .includes(q)
      );
    }

    items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return res.json({ success: true, data: items, meta: { total: items.length } });
  })
);

/**
 * GET /api/quotes/:id (Admin only)
 */
router.get(
  '/:id',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db.collection('quoteRequests').doc(req.params.id).get();
    if (!snap.exists) {
      throw new AppError(404, 'QUOTE_NOT_FOUND', 'Quotation request not found.');
    }
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: snap.id, ...snap.data() }),
    });
  })
);

/**
 * PATCH /api/quotes/:id (Admin only)
 */
router.patch(
  '/:id',
  verifyAdminToken,
  validateBody(updateQuoteSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('quoteRequests').doc(req.params.id);
    const snap = await ref.get();
    if (!snap.exists) {
      throw new AppError(404, 'QUOTE_NOT_FOUND', 'Quotation request not found.');
    }

    await ref.update({
      ...req.validatedBody,
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_quote',
      targetCollection: 'quoteRequests',
      targetId: snap.id,
      summary: `Updated quote ${snap.data().referenceNumber}${
        req.validatedBody.status ? ` to ${req.validatedBody.status}` : ''
      }`,
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

export default router;
