import { Router } from 'express';
import { FieldValue, getBucket, getDb } from '../config/firebaseAdmin.js';
import { env } from '../config/env.js';
import { optionalAdminToken, verifyAdminToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { serviceSchema, updateServiceSchema } from '../validators/schemas.js';
import { recordAdminLog } from '../services/auditService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import {
  serializeFirestoreData,
  slugify,
  validateCompanyImages,
} from '../utils/sanitize.js';

const router = Router();

async function deleteObsoleteServiceImages(images = []) {
  if (!Array.isArray(images) || images.length === 0 || !env.firebase.storageBucket) return;
  try {
    const bucket = getBucket();
    await Promise.allSettled(
      images
        .filter((img) => typeof img.path === 'string' && img.path.startsWith('services/'))
        .map((img) => bucket.file(img.path).delete({ ignoreNotFound: true }))
    );
  } catch {
    // Best-effort cleanup
  }
}

/**
 * GET /api/services
 */
router.get(
  '/',
  optionalAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const includeUnpublished =
      Boolean(req.admin) && String(req.query.includeUnpublished || '') === 'true';

    let query = db.collection('services');
    if (!includeUnpublished) {
      query = query.where('isPublished', '==', true);
    }

    const snap = await query.get();
    let services = snap.docs.map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }));

    const category = String(req.query.category || '').trim().toLowerCase();
    const featured = String(req.query.featured || '') === 'true';

    if (category && category !== 'all') {
      services = services.filter(
        (item) =>
          String(item.category || '').toLowerCase() === category ||
          String(item.categoryId || '').toLowerCase() === category
      );
    }
    if (featured) {
      services = services.filter((item) => item.featured === true);
    }

    services.sort(
      (a, b) =>
        (a.sortOrder ?? 99) - (b.sortOrder ?? 99) ||
        String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    );

    return res.json({
      success: true,
      data: services,
      meta: { total: services.length },
    });
  })
);

/**
 * GET /api/services/:slug
 */
router.get(
  '/:slug',
  optionalAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const key = String(req.params.slug || '').trim();

    let docSnap = await db.collection('services').doc(key).get();
    if (!docSnap.exists) {
      const bySlug = await db.collection('services').where('slug', '==', key).limit(1).get();
      if (!bySlug.empty) docSnap = bySlug.docs[0];
    }

    if (!docSnap.exists) {
      throw new AppError(404, 'SERVICE_NOT_FOUND', 'Service not found.');
    }

    const data = docSnap.data();
    if (!data.isPublished && !req.admin) {
      throw new AppError(404, 'SERVICE_NOT_FOUND', 'Service not found.');
    }

    return res.json({
      success: true,
      data: serializeFirestoreData({ id: docSnap.id, ...data }),
    });
  })
);

/**
 * POST /api/services (Admin only)
 */
router.post(
  '/',
  verifyAdminToken,
  validateBody(serviceSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const body = req.validatedBody;
    const slug = body.slug || slugify(body.name);
    if (!slug) {
      throw new AppError(400, 'INVALID_SLUG', 'Unable to generate a valid service slug.');
    }

    const existing = await db.collection('services').doc(slug).get();
    const ref = existing.exists ? db.collection('services').doc() : db.collection('services').doc(slug);
    const finalSlug = existing.exists ? `${slug}-${ref.id.slice(0, 5).toLowerCase()}` : slug;

    const validatedImages = validateCompanyImages(
      body.images,
      'services',
      env.firebase.storageBucket
    );

    await ref.set({
      id: ref.id,
      slug: finalSlug,
      name: body.name,
      shortDescription: body.shortDescription,
      fullDescription: body.fullDescription,
      categoryId: body.categoryId || slugify(body.category || 'core-services'),
      category: body.category || 'Agricultural Services',
      icon: body.icon,
      images: validatedImages,
      processSteps: body.processSteps,
      benefits: body.benefits,
      coverage: body.coverage,
      ctaLabel: body.ctaLabel || 'Enquire About This Service',
      featured: body.featured,
      isPublished: body.isPublished,
      sortOrder: body.sortOrder,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'create_service',
      targetCollection: 'services',
      targetId: ref.id,
      summary: `Added service "${body.name}"`,
    });

    const created = await ref.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * PUT /api/services/:id (Admin only)
 */
router.put(
  '/:id',
  verifyAdminToken,
  validateBody(updateServiceSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('services').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'SERVICE_NOT_FOUND', 'Service not found.');
    }

    const existing = snap.data();
    const updates = { ...req.validatedBody };

    if (updates.images) {
      updates.images = validateCompanyImages(
        updates.images,
        'services',
        env.firebase.storageBucket
      );
      const nextPaths = new Set(updates.images.map((i) => i.path).filter(Boolean));
      const removed = (existing.images || []).filter((i) => i.path && !nextPaths.has(i.path));
      await deleteObsoleteServiceImages(removed);
    }

    if (updates.category && !updates.categoryId) {
      updates.categoryId = slugify(updates.category);
    }

    updates.updatedAt = FieldValue.serverTimestamp();
    await ref.update(updates);

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'update_service',
      targetCollection: 'services',
      targetId: snap.id,
      summary: `Updated service "${updates.name || existing.name}"`,
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * DELETE /api/services/:id (Admin only)
 */
router.delete(
  '/:id',
  verifyAdminToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('services').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'SERVICE_NOT_FOUND', 'Service not found.');
    }

    const existing = snap.data();
    await deleteObsoleteServiceImages(existing.images || []);
    await ref.delete();

    await recordAdminLog({
      adminId: req.admin.uid,
      adminEmail: req.admin.email,
      action: 'delete_service',
      targetCollection: 'services',
      targetId: snap.id,
      summary: `Deleted service "${existing.name}"`,
    });

    return res.json({
      success: true,
      data: { id: snap.id, deleted: true },
    });
  })
);

export default router;
