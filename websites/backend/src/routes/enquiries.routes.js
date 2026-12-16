import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { createEnquirySchema, updateEnquirySchema } from '../validators/schemas.js';
import { recordAdminLog } from '../services/auditService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * POST /api/enquiries (Public, rate-limited)
 * Stores customer general, product, or service enquiry in Cloud Firestore.
 */
router.post(
  '/',
  validateBody(createEnquirySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const body = req.validatedBody;
    const ref = db.collection('enquiries').doc();

    await ref.set({
      id: ref.id,
      enquiryType: body.enquiryType,
      customerName: body.customerName,
      email: body.email,
      phone: body.phone,
      subject: body.subject,
      itemOfInterest: body.itemOfInterest,
      itemSlug: body.itemSlug,
      message: body.message,
      status: 'New',
      internalNotes: '',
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
 * GET /api/enquiries (Admin only)
 */
router.get(
  '/',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db.collection('enquiries').get();
    let items = snap.docs.map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }));

    const status = String(req.query.status || '').trim();
    const type = String(req.query.type || '').trim();
    const q = String(req.query.q || '').trim().toLowerCase();

    if (status && status !== 'All') {
      items = items.filter((item) => item.status === status);
    }
    if (type && type !== 'all') {
      items = items.filter((item) => item.enquiryType === type);
    }
    if (q) {
      items = items.filter((item) =>
        `${item.customerName} ${item.email} ${item.subject} ${item.itemOfInterest} ${item.message}`
          .toLowerCase()
          .includes(q)
      );
    }

    items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return res.json({ success: true, data: items, meta: { total: items.length } });
  })
);

/**
 * GET /api/enquiries/:id (Admin only)
 */
router.get(
  '/:id',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db.collection('enquiries').doc(req.params.id).get();
    if (!snap.exists) {
      throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
    }
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: snap.id, ...snap.data() }),
    });
  })
);

/**
 * PATCH /api/enquiries/:id (Admin only)
 */
router.patch(
  '/:id',
  verifyAdminToken,
  validateBody(updateEnquirySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('enquiries').doc(req.params.id);
    const snap = await ref.get();
    if (!snap.exists) {
      throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
    }

    await ref.update({
      ...req.validatedBody,
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_enquiry',
      targetCollection: 'enquiries',
      targetId: snap.id,
      summary: `Updated enquiry from "${snap.data().customerName}"${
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
