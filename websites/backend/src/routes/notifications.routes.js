import { Router } from 'express';
import { getDb } from '../config/firebaseAdmin.js';
import { verifyToken } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

/**
 * GET /api/notifications
 * Returns authenticated user's notifications and unread count.
 */
router.get(
  '/',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('notifications')
      .where('userId', '==', req.auth.uid)
      .get();

    const notifications = snap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      .slice(0, 50);

    const unreadCount = notifications.filter((item) => !item.isRead).length;

    return res.json({
      success: true,
      data: notifications,
      meta: { count: notifications.length, unreadCount },
    });
  })
);

/**
 * PATCH /api/notifications/read-all
 */
router.patch(
  '/read-all',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db
      .collection('notifications')
      .where('userId', '==', req.auth.uid)
      .where('isRead', '==', false)
      .get();

    if (!snap.empty) {
      const batch = db.batch();
      snap.docs.forEach((doc) => batch.update(doc.ref, { isRead: true }));
      await batch.commit();
    }

    return res.json({
      success: true,
      data: { markedRead: snap.size },
    });
  })
);

/**
 * PATCH /api/notifications/:id/read
 */
router.patch(
  '/:id/read',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const ref = db.collection('notifications').doc(req.params.id);
    const snap = await ref.get();

    if (!snap.exists) {
      throw new AppError(404, 'NOTIFICATION_NOT_FOUND', 'Notification not found.');
    }

    if (snap.data().userId !== req.auth.uid) {
      throw new AppError(403, 'FORBIDDEN', 'You cannot modify another user’s notification.');
    }

    await ref.update({ isRead: true });
    return res.json({
      success: true,
      data: { id: req.params.id, isRead: true },
    });
  })
);

export default router;
