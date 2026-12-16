import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { siteContentSchema } from '../validators/schemas.js';
import { recordAdminLog } from '../services/auditService.js';
import { asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * GET /api/site-content (Public)
 */
router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const snap = await db.collection('siteContent').doc('company').get();
    return res.json({
      success: true,
      data: snap.exists ? serializeFirestoreData(snap.data()) : null,
    });
  })
);

/**
 * PUT /api/site-content (Admin only)
 */
router.put(
  '/',
  verifyAdminToken,
  validateBody(siteContentSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('siteContent').doc('company');
    await ref.set(
      {
        ...req.validatedBody,
        updatedAt: FieldValue.serverTimestamp(),
        updatedBy: req.admin.uid,
      },
      { merge: true }
    );

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_site_content',
      targetCollection: 'siteContent',
      targetId: 'company',
      summary: 'Updated MUKSAFAL website content and contact settings',
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData(updated.data()),
    });
  })
);

export default router;
