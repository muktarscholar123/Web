import { Router } from 'express';
import { FieldValue, getBucket, getDb } from '../config/firebaseAdmin.js';
import { env } from '../config/env.js';
import { optionalAdminToken, verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { productSchema, updateProductSchema } from '../validators/schemas.js';
import { recordAdminLog } from '../services/auditService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import {
  serializeFirestoreData,
  slugify,
  validateCompanyImages,
} from '../utils/sanitize.js';

const router = Router();

async function deleteObsoleteStorageImages(images = []) {
  if (!Array.isArray(images) || images.length === 0 || !env.firebase.storageBucket) return;
  try {
    const bucket = getBucket();
    await Promise.allSettled(
      images
        .filter((img) => typeof img.path === 'string' && img.path.startsWith('products/'))
        .map((img) => bucket.file(img.path).delete({ ignoreNotFound: true }))
    );
  } catch {
    // Best-effort cleanup
  }
}

/**
 * GET /api/products
 * Publicly returns published MUKSAFAL products.
 * Verified admins may pass ?includeUnpublished=true to see drafts as well.
 */
router.get(
  '/',
  optionalAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const includeUnpublished =
      Boolean(req.admin) && String(req.query.includeUnpublished || '') === 'true';

    let query = db.collection('products');
    if (!includeUnpublished) {
      query = query.where('isPublished', '==', true);
    }

    const snap = await query.get();
    let products = snap.docs.map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }));

    const category = String(req.query.category || '').trim().toLowerCase();
    const q = String(req.query.q || '').trim().toLowerCase();
    const featured = String(req.query.featured || '') === 'true';

    if (category && category !== 'all') {
      products = products.filter(
        (item) =>
          String(item.category || '').toLowerCase() === category ||
          String(item.categoryId || '').toLowerCase() === category
      );
    }

    if (featured) {
      products = products.filter((item) => item.featured === true);
    }

    if (q) {
      products = products.filter((item) => {
        const haystack = [
          item.name,
          item.category,
          item.shortDescription,
          item.fullDescription,
          item.packaging,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    products.sort(
      (a, b) =>
        (a.sortOrder ?? 99) - (b.sortOrder ?? 99) ||
        String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    );

    const total = products.length;
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(100, Math.max(1, Number(req.query.limit || 50)));
    const start = (page - 1) * limit;
    const items = products.slice(start, start + limit);

    return res.json({
      success: true,
      data: items,
      meta: { total, page, limit, hasMore: start + limit < total },
    });
  })
);

/**
 * GET /api/products/:slug
 * Looks up a product by document ID or slug.
 */
router.get(
  '/:slug',
  optionalAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const key = String(req.params.slug || '').trim();

    let docSnap = await db.collection('products').doc(key).get();
    if (!docSnap.exists) {
      const bySlug = await db.collection('products').where('slug', '==', key).limit(1).get();
      if (!bySlug.empty) {
        docSnap = bySlug.docs[0];
      }
    }

    if (!docSnap.exists) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
    }

    const data = docSnap.data();
    if (!data.isPublished && !req.admin) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
    }

    return res.json({
      success: true,
      data: serializeFirestoreData({ id: docSnap.id, ...data }),
    });
  })
);

/**
 * POST /api/products (Admin only)
 */
router.post(
  '/',
  verifyAdminToken,
  validateBody(productSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const body = req.validatedBody;
    const slug = body.slug || slugify(body.name);
    if (!slug) {
      throw new AppError(400, 'INVALID_SLUG', 'Unable to generate a valid product slug.');
    }

    const existing = await db.collection('products').doc(slug).get();
    const ref = existing.exists ? db.collection('products').doc() : db.collection('products').doc(slug);
    const finalSlug = existing.exists ? `${slug}-${ref.id.slice(0, 5).toLowerCase()}` : slug;

    const validatedImages = validateCompanyImages(
      body.images,
      'products',
      env.firebase.storageBucket
    );

    const payload = {
      id: ref.id,
      slug: finalSlug,
      name: body.name,
      shortDescription: body.shortDescription,
      fullDescription: body.fullDescription,
      categoryId: body.categoryId || slugify(body.category),
      category: body.category,
      images: validatedImages,
      specifications: body.specifications,
      packaging: body.packaging,
      supplyInfo: body.supplyInfo,
      availabilityStatus: body.availabilityStatus,
      availabilityText:
        body.availabilityText ||
        (body.availabilityStatus === 'available'
          ? 'Available'
          : body.availabilityStatus === 'seasonal'
            ? 'Seasonal Availability'
            : body.availabilityStatus === 'unavailable'
              ? 'Currently Unavailable'
              : 'Available Upon Enquiry'),
      featured: body.featured,
      isPublished: body.isPublished,
      isSample: body.isSample,
      sortOrder: body.sortOrder,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await ref.set(payload);
    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'create_product',
      targetCollection: 'products',
      targetId: ref.id,
      summary: `Added product "${body.name}"`,
    });

    const created = await ref.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * PUT /api/products/:id (Admin only)
 */
router.put(
  '/:id',
  verifyAdminToken,
  validateBody(updateProductSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('products').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
    }

    const existing = snap.data();
    const updates = { ...req.validatedBody };

    if (updates.images) {
      updates.images = validateCompanyImages(
        updates.images,
        'products',
        env.firebase.storageBucket
      );
      const nextPaths = new Set(updates.images.map((i) => i.path).filter(Boolean));
      const removed = (existing.images || []).filter((i) => i.path && !nextPaths.has(i.path));
      await deleteObsoleteStorageImages(removed);
    }

    if (updates.category && !updates.categoryId) {
      updates.categoryId = slugify(updates.category);
    }

    updates.updatedAt = FieldValue.serverTimestamp();
    await ref.update(updates);

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_product',
      targetCollection: 'products',
      targetId: snap.id,
      summary: `Updated product "${updates.name || existing.name}"`,
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * DELETE /api/products/:id (Admin only)
 */
router.delete(
  '/:id',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('products').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
    }

    const existing = snap.data();
    await deleteObsoleteStorageImages(existing.images || []);
    await ref.delete();

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'delete_product',
      targetCollection: 'products',
      targetId: snap.id,
      summary: `Deleted product "${existing.name}"`,
    });

    return res.json({
      success: true,
      data: { id: snap.id, deleted: true },
    });
  })
);

export default router;
