import { Router } from 'express';
import { FieldValue, getDb } from '../config/firebaseAdmin.js';
import { env } from '../config/env.js';
import { requireActiveUser, verifyToken } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { initProfileSchema, updateProfileSchema } from '../validators/schemas.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeFirestoreData, validateOwnedAvatarUrl } from '../utils/sanitize.js';

const router = Router();

/**
 * POST /api/users/profile/init
 * Idempotently initialises the authenticated user's profile after Firebase Auth signup.
 * Role is always locked to 'user' and accountStatus to 'active'.
 */
router.post(
  '/profile/init',
  verifyToken,
  validateBody(initProfileSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { uid, email, isAdminClaim } = req.auth;
    const ref = db.collection('users').doc(uid);
    const snap = await ref.get();

    if (snap.exists) {
      const existing = serializeFirestoreData({ id: snap.id, ...snap.data() });
      return res.json({
        success: true,
        data: {
          ...existing,
          isAdmin: isAdminClaim && existing.role === 'admin',
        },
      });
    }

    const { displayName, businessName, phone, whatsappNumber, location } = req.validatedBody;
    const newProfile = {
      uid,
      email,
      displayName,
      businessName: businessName || '',
      phone: phone || '',
      whatsappNumber: whatsappNumber || '',
      location: location || '',
      bio: '',
      photoURL: null,
      role: 'user',
      accountStatus: 'active',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await ref.set(newProfile);
    const createdSnap = await ref.get();
    const created = serializeFirestoreData({ id: createdSnap.id, ...createdSnap.data() });

    return res.status(201).json({
      success: true,
      data: {
        ...created,
        isAdmin: false,
      },
    });
  })
);

/**
 * GET /api/users/me
 * Returns authenticated user's private profile.
 */
router.get(
  '/me',
  verifyToken,
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { uid, email, isAdminClaim } = req.auth;
    const ref = db.collection('users').doc(uid);
    const snap = await ref.get();

    if (!snap.exists) {
      const fallback = {
        uid,
        email,
        displayName: email.split('@')[0] || 'Marketplace Member',
        businessName: '',
        phone: '',
        whatsappNumber: '',
        location: '',
        bio: '',
        photoURL: null,
        role: 'user',
        accountStatus: 'active',
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };
      await ref.set(fallback);
      const fresh = await ref.get();
      return res.json({
        success: true,
        data: {
          ...serializeFirestoreData({ id: fresh.id, ...fresh.data() }),
          isAdmin: false,
        },
      });
    }

    const profile = serializeFirestoreData({ id: snap.id, ...snap.data() });
    return res.json({
      success: true,
      data: {
        ...profile,
        isAdmin: isAdminClaim && profile.role === 'admin' && profile.accountStatus !== 'suspended',
      },
    });
  })
);

/**
 * PATCH /api/users/me
 * Updates allowed profile fields only. Never allows changing role or accountStatus.
 */
router.patch(
  '/me',
  verifyToken,
  requireActiveUser,
  validateBody(updateProfileSchema),
  asyncHandler(async (req, res) => {
    const db = getDb();
    const { uid, isAdminClaim } = req.auth;
    const updates = { ...req.validatedBody };

    if ('photoURL' in updates) {
      updates.photoURL = validateOwnedAvatarUrl(
        updates.photoURL,
        uid,
        env.firebase.storageBucket
      );
    }

    updates.updatedAt = FieldValue.serverTimestamp();

    const ref = db.collection('users').doc(uid);
    await ref.set(updates, { merge: true });
    const updatedSnap = await ref.get();
    const profile = serializeFirestoreData({ id: updatedSnap.id, ...updatedSnap.data() });

    // Best-effort sync of seller snapshot on active listings owned by this user
    if (
      'displayName' in req.validatedBody ||
      'businessName' in req.validatedBody ||
      'whatsappNumber' in req.validatedBody ||
      'photoURL' in req.validatedBody
    ) {
      const listingsSnap = await db
        .collection('listings')
        .where('sellerId', '==', uid)
        .limit(50)
        .get();
      if (!listingsSnap.empty) {
        const batch = db.batch();
        const sellerSnapshot = {
          displayName: profile.displayName || '',
          businessName: profile.businessName || '',
          photoURL: profile.photoURL || null,
          whatsappNumber: profile.whatsappNumber || null,
        };
        listingsSnap.docs.forEach((doc) => {
          batch.update(doc.ref, { sellerSnapshot });
        });
        await batch.commit();
      }
    }

    return res.json({
      success: true,
      data: {
        ...profile,
        isAdmin: isAdminClaim && profile.role === 'admin' && profile.accountStatus !== 'suspended',
      },
    });
  })
);

/**
 * GET /api/users/:uid/public
 * Publicly safe seller summary (excludes private email, role, accountStatus).
 */
router.get(
  '/:uid/public',
  asyncHandler(async (req, res) => {
    const db = getDb();
    const snap = await db.collection('users').doc(req.params.uid).get();
    if (!snap.exists) {
      throw new AppError(404, 'USER_NOT_FOUND', 'Seller profile not found.');
    }
    const data = snap.data();
    return res.json({
      success: true,
      data: {
        uid: snap.id,
        displayName: data.displayName || 'Marketplace Seller',
        businessName: data.businessName || '',
        location: data.location || '',
        bio: data.bio || '',
        photoURL: data.photoURL || null,
        whatsappNumber: data.whatsappNumber || null,
      },
    });
  })
);

export default router;
