import { Router } from 'express';
import { getDb } from '../config/firebaseAdmin.js';
import { asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * GET /api/categories
 * Publicly returns active agricultural product and service categories.
 */
router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const snap = await db.collection('categories').where('isActive', '==', true).get();

    const categories = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99) || a.name.localeCompare(b.name));

    return res.json({
      success: true,
      data: categories,
      meta: { count: categories.length },
    });
  })
);

export default router;
