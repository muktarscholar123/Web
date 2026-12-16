import { getAuth, getDb } from '../config/firebaseAdmin.js';
import { AppError } from '../utils/errors.js';

function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

/**
 * Verifies the Firebase ID token via Firebase Admin SDK.
 * Never trusts client-supplied UIDs or roles.
 */
export async function verifyToken(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new AppError(401, 'UNAUTHORIZED', 'Authentication token is required.');
    }

    const decoded = await getAuth().verifyIdToken(token, true);
    req.auth = {
      uid: decoded.uid,
      email: decoded.email || '',
      emailVerified: Boolean(decoded.email_verified),
      isAdminClaim: decoded.admin === true,
    };

    const userSnap = await getDb().collection('users').doc(decoded.uid).get();
    req.userProfile = userSnap.exists ? { id: userSnap.id, ...userSnap.data() } : null;

    return next();
  } catch (err) {
    if (err instanceof AppError) {
      return next(err);
    }
    if (err?.code === 'auth/id-token-revoked') {
      return next(new AppError(401, 'TOKEN_REVOKED', 'Your session has been revoked. Please sign in again.'));
    }
    if (err?.code === 'auth/id-token-expired') {
      return next(new AppError(401, 'TOKEN_EXPIRED', 'Your session has expired. Please sign in again.'));
    }
    return next(new AppError(401, 'INVALID_TOKEN', 'Invalid or unverifiable authentication token.'));
  }
}

/**
 * Optional auth middleware for public endpoints that behave differently when signed in
 * (e.g. owner previewing an inactive listing or authenticated buyer sending an enquiry).
 */
export async function optionalAuth(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    req.auth = null;
    req.userProfile = null;
    return next();
  }
  return verifyToken(req, res, next);
}

/**
 * Blocks suspended user accounts from creating listings, reports, or modifying content.
 */
export function requireActiveUser(req, _res, next) {
  if (!req.auth) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Authentication is required.'));
  }
  if (req.userProfile?.accountStatus === 'suspended') {
    return next(
      new AppError(
        403,
        'ACCOUNT_SUSPENDED',
        'Your account is currently suspended and cannot perform this action.'
      )
    );
  }
  return next();
}

/**
 * Enforces verified administrator privileges using BOTH Firebase Auth custom claim
 * (`admin === true`) AND Firestore `users/{uid}.role === 'admin'`.
 */
export function requireAdmin(req, _res, next) {
  if (!req.auth) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Authentication is required.'));
  }

  const hasVerifiedAdmin =
    req.auth.isAdminClaim === true &&
    req.userProfile?.role === 'admin' &&
    req.userProfile?.accountStatus !== 'suspended';

  if (!hasVerifiedAdmin) {
    return next(
      new AppError(403, 'FORBIDDEN', 'Verified administrator privileges are required.')
    );
  }

  return next();
}
