import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { categorySchema, updateCategorySchema } from '../validators/schemas.js';
import { recordAdminLog } from '../services/auditService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData, slugify } from '../utils/sanitize.js';

const router = Router();

function collectionForKind(kind) {
  return kind === 'service' ? 'serviceCategories' : 'productCategories';
}

/**
 * GET /api/categories
 * Returns both productCategories and serviceCategories (or filtered by ?kind=product|service).
 */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const db = getDb();
    const kind = String(req.query.kind || '').trim();

    const sortCats = (docs) =>
      docs
        .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99) || a.name.localeCompare(b.name));

    if (kind === 'product' || kind === 'service') {
      const snap = await db.collection(collectionForKind(kind)).get();
      return res.json({ success: true, data: sortCats(snap.docs) });
    }

    const [prodSnap, svcSnap] = await Promise.all([
      db.collection('productCategories').get(),
      db.collection('serviceCategories').get(),
    ]);

    return res.json({
      success: true,
      data: {
        productCategories: sortCats(prodSnap.docs),
        serviceCategories: sortCats(svcSnap.docs),
      },
    });
  })
);

/**
 * POST /api/categories (Admin only)
 */
router.post(
  '/',
  verifyAdminToken,
  validateBody(categorySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { kind, name, slug: rawSlug, description, sortOrder, isActive } = req.validatedBody;
    const collectionName = collectionForKind(kind);
    const slug = rawSlug || slugify(name);
    if (!slug) {
      throw new AppError(400, 'INVALID_SLUG', 'Unable to generate a valid category slug.');
    }

    const ref = db.collection(collectionName).doc(slug);
    const snap = await ref.get();
    if (snap.exists) {
      throw new AppError(409, 'CATEGORY_EXISTS', `Category "${name}" already exists.`);
    }

    await ref.set({
      id: slug,
      slug,
      name,
      description,
      sortOrder,
      isActive,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'create_category',
      targetCollection: collectionName,
      targetId: slug,
      summary: `Created ${kind} category "${name}"`,
    });

    const created = await ref.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * PUT /api/categories/:id (Admin only)
 */
router.put(
  '/:id',
  verifyAdminToken,
  validateBody(updateCategorySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { kind, ...updates } = req.validatedBody;
    const collectionName = collectionForKind(kind);
    const ref = db.collection(collectionName).doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'CATEGORY_NOT_FOUND', 'Category not found.');
    }

    await ref.update({
      ...updates,
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_category',
      targetCollection: collectionName,
      targetId: snap.id,
      summary: `Updated ${kind} category "${updates.name || snap.data().name}"`,
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * DELETE /api/categories/:id?kind=product|service (Admin only)
 */
router.delete(
  '/:id',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const kind = req.query.kind === 'service' ? 'service' : 'product';
    const collectionName = collectionForKind(kind);
    const ref = db.collection(collectionName).doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'CATEGORY_NOT_FOUND', 'Category not found.');
    }

    const name = snap.data().name;
    await ref.delete();

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'delete_category',
      targetCollection: collectionName,
      targetId: snap.id,
      summary: `Deleted ${kind} category "${name}"`,
    });

    return res.json({
      success: true,
      data: { id: snap.id, deleted: true },
    });
  })
);

export default router;
