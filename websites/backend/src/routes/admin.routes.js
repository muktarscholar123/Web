import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { requireAdmin, verifyToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import {
  categorySchema,
  moderateListingSchema,
  reviewReportSchema,
  updateCategorySchema,
  userStatusSchema,
} from '../validators/schemas.js';
import { recordAdminAction } from '../services/auditService.js';
import { createNotification } from '../services/notificationService.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

// Every route under /api/admin requires verified Firebase ID token AND verified admin claim + role
router.use(verifyToken, requireAdmin);

/**
 * GET /api/admin/overview
 */
router.get(
  '/overview',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const [listingsSnap, reportsSnap, usersSnap] = await Promise.all([
      db.collection('listings').get(),
      db.collection('reports').get(),
      db.collection('users').get(),
    ]);

    let activeListings = 0;
    let inactiveListings = 0;
    let suspendedListings = 0;
    listingsSnap.docs.forEach((doc) => {
      const status = doc.data()?.status;
      if (status === 'active') activeListings += 1;
      else if (status === 'inactive') inactiveListings += 1;
      else if (status === 'suspended') suspendedListings += 1;
    });

    let openReports = 0;
    reportsSnap.docs.forEach((doc) => {
      if (['open', 'under_review'].includes(doc.data()?.status)) openReports += 1;
    });

    return res.json({
      success: true,
      data: {
        activeListings,
        inactiveListings,
        suspendedListings,
        openReports,
        totalReports: reportsSnap.size,
        totalUsers: usersSnap.size,
      },
    });
  })
);

/**
 * GET /api/admin/reports
 */
router.get(
  '/reports',
  asyncHandler(async (req, res) => {
    const db = getDb();
    const statusFilter = String(req.query.status || '').trim();
    let query = db.collection('reports');
    if (['open', 'under_review', 'resolved', 'dismissed'].includes(statusFilter)) {
      query = query.where('status', '==', statusFilter);
    }

    const snap = await query.get();
    const reports = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: reports,
      meta: { count: reports.length },
    });
  })
);

/**
 * PATCH /api/admin/reports/:id
 */
router.patch(
  '/reports/:id',
  validateBody(reviewReportSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('reports').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'REPORT_NOT_FOUND', 'Report not found.');
    }

    const existing = snap.data();
    const { status, resolutionNote } = req.validatedBody;

    await ref.update({
      status,
      resolutionNote,
      reviewedBy: req.auth.uid,
      reviewedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminAction({
      adminId: req.auth.uid,
      adminEmail: req.auth.email,
      action: status === 'dismissed' ? 'dismiss_report' : 'resolve_report',
      targetCollection: 'reports',
      targetId: snap.id,
      reason: resolutionNote,
      metadata: {
        previousStatus: existing.status,
        newStatus: status,
        listingId: existing.listingId,
      },
    });

    if (existing.reporterId && ['resolved', 'dismissed'].includes(status)) {
      await createNotification({
        userId: existing.reporterId,
        type: 'report_resolved',
        title: `Update on your report for "${existing.listingTitle}"`,
        message: `Your report was marked as ${status}. Note: ${resolutionNote}`,
        relatedEntityType: 'report',
        relatedEntityId: snap.id,
      });
    }

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * GET /api/admin/listings
 */
router.get(
  '/listings',
  asyncHandler(async (req, res) => {
    const db = getDb();
    const statusFilter = String(req.query.status || '').trim();
    let query = db.collection('listings');
    if (['active', 'inactive', 'suspended', 'removed'].includes(statusFilter)) {
      query = query.where('status', '==', statusFilter);
    }

    const snap = await query.limit(150).get();
    const listings = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: listings,
      meta: { count: listings.length },
    });
  })
);

/**
 * PATCH /api/admin/listings/:id/moderate
 * Post-publication moderation: suspend, remove, or restore a published listing.
 */
router.patch(
  '/listings/:id/moderate',
  validateBody(moderateListingSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('listings').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'LISTING_NOT_FOUND', 'Listing not found.');
    }

    const existing = snap.data();
    const { status, reason } = req.validatedBody;

    await ref.update({
      status,
      moderationNote: reason,
      moderatedBy: req.auth.uid,
      moderatedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    const actionMap = {
      suspended: 'suspend_listing',
      removed: 'remove_listing',
      active: 'restore_listing',
    };

    await recordAdminAction({
      adminId: req.auth.uid,
      adminEmail: req.auth.email,
      action: actionMap[status],
      targetCollection: 'listings',
      targetId: snap.id,
      reason,
      metadata: {
        previousStatus: existing.status,
        newStatus: status,
        sellerId: existing.sellerId,
        listingTitle: existing.title,
      },
    });

    await createNotification({
      userId: existing.sellerId,
      type: 'listing_moderated',
      title: `Moderation update for "${existing.title}"`,
      message: `Your listing status was changed to "${status}" by an administrator. Reason: ${reason}`,
      relatedEntityType: 'listing',
      relatedEntityId: snap.id,
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * GET /api/admin/users
 */
router.get(
  '/users',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const snap = await db.collection('users').limit(150).get();
    const users = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: users,
      meta: { count: users.length },
    });
  })
);

/**
 * PATCH /api/admin/users/:uid/status
 */
router.patch(
  '/users/:uid/status',
  validateBody(userStatusSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const targetUid = req.params.uid;
    if (targetUid === req.auth.uid) {
      throw new AppError(400, 'SELF_MODERATION_BLOCKED', 'Administrators cannot suspend their own account.');
    }

    const ref = db.collection('users').doc(targetUid);
    const snap = await ref.get();
    if (!snap.exists) {
      throw new AppError(404, 'USER_NOT_FOUND', 'User not found.');
    }

    const existing = snap.data();
    const { accountStatus, reason } = req.validatedBody;

    await ref.update({
      accountStatus,
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminAction({
      adminId: req.auth.uid,
      adminEmail: req.auth.email,
      action: accountStatus === 'suspended' ? 'suspend_user' : 'restore_user',
      targetCollection: 'users',
      targetId: targetUid,
      reason,
      metadata: {
        previousStatus: existing.accountStatus,
        newStatus: accountStatus,
      },
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * POST /api/admin/categories
 */
router.post(
  '/categories',
  validateBody(categorySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { id, name, type, description, icon, isActive, sortOrder } = req.validatedBody;
    const ref = db.collection('categories').doc(id);
    const snap = await ref.get();

    if (snap.exists) {
      throw new AppError(409, 'CATEGORY_EXISTS', `Category "${id}" already exists.`);
    }

    await ref.set({
      id,
      name,
      type,
      description,
      icon,
      isActive,
      sortOrder,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminAction({
      adminId: req.auth.uid,
      adminEmail: req.auth.email,
      action: 'manage_category',
      targetCollection: 'categories',
      targetId: id,
      reason: `Created category "${name}"`,
      metadata: { operation: 'create', type },
    });

    const created = await ref.get();
    return res.status(201).json({
      success: true,
      data: serializeFirestoreData({ id: created.id, ...created.data() }),
    });
  })
);

/**
 * PATCH /api/admin/categories/:id
 */
router.patch(
  '/categories/:id',
  validateBody(updateCategorySchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('categories').doc(req.params.id);
    const snap = await ref.get();
    if (!snap.exists) {
      throw new AppError(404, 'CATEGORY_NOT_FOUND', 'Category not found.');
    }

    await ref.update({
      ...req.validatedBody,
      updatedAt: FieldValue.serverTimestamp(),
    });

    await recordAdminAction({
      adminId: req.auth.uid,
      adminEmail: req.auth.email,
      action: 'manage_category',
      targetCollection: 'categories',
      targetId: snap.id,
      reason: `Updated category "${snap.id}"`,
      metadata: { operation: 'update', updates: req.validatedBody },
    });

    const updated = await ref.get();
    return res.json({
      success: true,
      data: serializeFirestoreData({ id: updated.id, ...updated.data() }),
    });
  })
);

/**
 * GET /api/admin/logs
 */
router.get(
  '/logs',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const snap = await db.collection('adminLogs').limit(100).get();
    const logs = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

    return res.json({
      success: true,
      data: logs,
      meta: { count: logs.length },
    });
  })
);

export default router;
