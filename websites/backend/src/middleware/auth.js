import { getAuth, getDb } from '../config/firebaseAdmin.js';
import { AppError } from '../utils/errors.js';

function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

/**
 * Verifies a Firebase ID token and enforces authorised MUKSAFAL administrator privileges.
 * Never trusts client-supplied roles or UIDs.
 * Requires BOTH custom claim `admin === true` AND an active `administrators/{uid}` Firestore doc.
 */
export async function verifyAdminToken(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new AppError(401, 'UNAUTHORIZED', 'Administrator authentication token is required.');
    }

    const decoded = await getAuth().verifyIdToken(token, true);
    if (decoded.admin !== true) {
      throw new AppError(403, 'FORBIDDEN', 'Authorised MUKSAFAL administrator privileges are required.');
    }

    const adminSnap = await getDb().collection('administrators').doc(decoded.uid).get();
    if (!adminSnap.exists || adminSnap.data()?.isActive === false) {
      throw new AppError(403, 'FORBIDDEN', 'Your administrator account is not active.');
    }

    const adminData = adminSnap.data();
    req.admin = {
      uid: decoded.uid,
      email: decoded.email || adminData.email || '',
      displayName: adminData.displayName || decoded.name || 'MUKSAFAL Administrator',
      role: adminData.role || 'admin',
    };

    return next();
  } catch (err) {
    if (err instanceof AppError) {
      return next(err);
    }
    if (err?.code === 'auth/id-token-revoked') {
      return next(new AppError(401, 'TOKEN_REVOKED', 'Session revoked. Please sign in again.'));
    }
    if (err?.code === 'auth/id-token-expired') {
      return next(new AppError(401, 'TOKEN_EXPIRED', 'Session expired. Please sign in again.'));
    }
    return next(new AppError(401, 'INVALID_TOKEN', 'Invalid administrator authentication token.'));
  }
}

/**
 * Optional admin token parser for public GET endpoints that return unpublished drafts
 * only when a verified administrator passes ?includeUnpublished=true.
 */
export async function optionalAdminToken(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    req.admin = null;
    return next();
  }
  return verifyAdminToken(req, res, next);
}

/**
 * Pure helper exported for unit-testing admin claim + active record verification logic.
 */
export function assertAdminClaims({ isAdminClaim, adminRecord }) {
  if (isAdminClaim !== true) {
    throw new AppError(403, 'FORBIDDEN', 'Authorised MUKSAFAL administrator privileges are required.');
  }
  if (!adminRecord || adminRecord.isActive === false) {
    throw new AppError(403, 'FORBIDDEN', 'Your administrator account is not active.');
  }
  return true;
}
