import { Router } from 'express';
import { getDb } from '../config/firebaseAdmin.js';
import { verifyAdminToken } from '../middleware/auth.js';
import { asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData } from '../utils/sanitize.js';

const router = Router();

router.use(verifyAdminToken);

/**
 * GET /api/admin/profile
 */
router.get(
  '/profile',
  asyncHandler(async (req, res) => {
    return res.json({
      success: true,
      data: {
        ...req.admin,
        isAdmin: true,
      },
    });
  })
);

/**
 * GET /api/admin/dashboard
 * Returns overview counts and recent administrative activity logs.
 */
router.get(
  '/dashboard',
  asyncHandler(async (_req, res) => {
    const db = getDb();
    const [productsSnap, servicesSnap, enquiriesSnap, quotesSnap, logsSnap] = await Promise.all([
      db.collection('products').get(),
      db.collection('services').get(),
      db.collection('enquiries').get(),
      db.collection('quoteRequests').get(),
      db.collection('adminLogs').limit(50).get(),
    ]);

    let availableProducts = 0;
    let unavailableProducts = 0;
    productsSnap.docs.forEach((doc) => {
      const status = doc.data()?.availabilityStatus;
      if (status === 'unavailable') unavailableProducts += 1;
      else availableProducts += 1;
    });

    let newEnquiries = 0;
    enquiriesSnap.docs.forEach((doc) => {
      if (doc.data()?.status === 'New') newEnquiries += 1;
    });

    let pendingQuotes = 0;
    quotesSnap.docs.forEach((doc) => {
      if (['New', 'In Progress'].includes(doc.data()?.status)) pendingQuotes += 1;
    });

    const recentActivity = logsSnap.docs
      .map((doc) => serializeFirestoreData({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      .slice(0, 15);

    return res.json({
      success: true,
      data: {
        metrics: {
          totalProducts: productsSnap.size,
          availableProducts,
          unavailableProducts,
          totalServices: servicesSnap.size,
          totalEnquiries: enquiriesSnap.size,
          newEnquiries,
          totalQuotes: quotesSnap.size,
          pendingQuotes,
        },
        recentActivity,
      },
    });
  })
);

export default router;
