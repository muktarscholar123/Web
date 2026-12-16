import { AppError } from './errors.js';

/**
 * Strips HTML tags and normalises whitespace to mitigate stored XSS payloads.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strips HTML tags while preserving line breaks for descriptions/messages.
 */
export function sanitizeMultilineText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

/**
 * Sanitises phone / WhatsApp numbers to digits with optional leading +.
 */
export function sanitizePhone(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return hasPlus ? `+${digits}` : digits;
}

/**
 * Sanitises WhatsApp numbers strictly to digits (for https://wa.me/<digits>).
 */
export function sanitizeWhatsapp(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/\D/g, '');
}

/**
 * Generates lowercase search tokens from title, category, description, and location.
 */
export function buildSearchTokens({ title = '', categoryName = '', description = '', location = {} }) {
  const combined = [
    title,
    categoryName,
    description.slice(0, 300),
    location?.state || '',
    location?.city || '',
  ]
    .join(' ')
    .toLowerCase();

  const words = combined
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length >= 2);

  return Array.from(new Set(words)).slice(0, 60);
}

/**
 * Validates that every uploaded Storage image path belongs strictly to the authenticated user
 * and that the URL points to Firebase Storage (preventing arbitrary external hotlinks or path spoofing).
 */
export function validateOwnedStorageImages(images, uid, folderPrefix, configuredBucket = '') {
  if (!Array.isArray(images)) return [];

  return images.map((img) => {
    const cleanPath = String(img.path || '').trim();
    const expectedPrefix = `${folderPrefix}/${uid}/`;

    if (!cleanPath.startsWith(expectedPrefix) || cleanPath.includes('..')) {
      throw new AppError(
        400,
        'INVALID_IMAGE_PATH',
        `Image storage path must belong to your authenticated account (${expectedPrefix}...).`
      );
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(img.url);
    } catch {
      throw new AppError(400, 'INVALID_IMAGE_URL', 'Image URL must be a valid HTTPS URL.');
    }

    const allowedHosts = ['firebasestorage.googleapis.com', 'storage.googleapis.com'];
    if (parsedUrl.protocol !== 'https:' || !allowedHosts.includes(parsedUrl.hostname)) {
      throw new AppError(
        400,
        'INVALID_IMAGE_HOST',
        'Image URL must be hosted on Firebase Storage.'
      );
    }

    if (configuredBucket && !img.url.includes(encodeURIComponent(configuredBucket)) && !img.url.includes(configuredBucket)) {
      throw new AppError(
        400,
        'INVALID_IMAGE_BUCKET',
        'Image URL does not match the configured Firebase Storage bucket.'
      );
    }

    return {
      url: img.url.trim(),
      path: cleanPath,
      alt: sanitizeText(img.alt || 'Agricultural listing image').slice(0, 140),
    };
  });
}

/**
 * Validates an optional single avatar URL/path owned by the authenticated user.
 */
export function validateOwnedAvatarUrl(photoURL, uid, configuredBucket = '') {
  if (photoURL === null || photoURL === '') return null;
  let parsedUrl;
  try {
    parsedUrl = new URL(photoURL);
  } catch {
    throw new AppError(400, 'INVALID_AVATAR_URL', 'Profile image URL must be a valid HTTPS URL.');
  }

  const allowedHosts = ['firebasestorage.googleapis.com', 'storage.googleapis.com'];
  if (parsedUrl.protocol !== 'https:' || !allowedHosts.includes(parsedUrl.hostname)) {
    throw new AppError(400, 'INVALID_AVATAR_HOST', 'Profile image must be hosted on Firebase Storage.');
  }

  const decodedPathname = decodeURIComponent(parsedUrl.pathname);
  if (!decodedPathname.includes(`profiles/${uid}/`)) {
    throw new AppError(400, 'INVALID_AVATAR_PATH', 'Profile image must belong to your own storage folder.');
  }

  if (configuredBucket && !photoURL.includes(encodeURIComponent(configuredBucket)) && !photoURL.includes(configuredBucket)) {
    throw new AppError(400, 'INVALID_AVATAR_BUCKET', 'Profile image does not match configured Storage bucket.');
  }

  return photoURL.trim();
}

/**
 * Converts Firestore Timestamp fields recursively to ISO strings for clean JSON responses.
 */
export function serializeFirestoreData(data) {
  if (data === null || data === undefined) return data;
  if (typeof data?.toDate === 'function') {
    return data.toDate().toISOString();
  }
  if (Array.isArray(data)) {
    return data.map(serializeFirestoreData);
  }
  if (typeof data === 'object') {
    const out = {};
    for (const [key, value] of Object.entries(data)) {
      out[key] = serializeFirestoreData(value);
    }
    return out;
  }
  return data;
}
