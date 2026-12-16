import { AppError } from './errors.js';

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeMultilineText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

export function sanitizePhone(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return hasPlus ? `+${digits}` : digits;
}

export function sanitizeWhatsapp(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/\D/g, '');
}

export function slugify(value) {
  return sanitizeText(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/**
 * Validates product, service, or company image entries.
 * Allows either:
 * 1) Valid Firebase Storage HTTPS URLs under products/, services/, or company/
 * 2) Bundled static company assets under /images/...
 */
export function validateCompanyImages(images, allowedFolder, configuredBucket = '') {
  if (!Array.isArray(images)) return [];

  return images.map((img) => {
    const rawUrl = String(img.url || '').trim();
    const rawPath = img.path ? String(img.path).trim() : null;
    const alt = sanitizeText(img.alt || 'MUKSAFAL Agric & Trading image').slice(0, 160);

    if (rawUrl.startsWith('/images/') && !rawUrl.includes('..')) {
      return { url: rawUrl, path: null, alt };
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      throw new AppError(400, 'INVALID_IMAGE_URL', 'Image URL must be a valid HTTPS URL or bundled /images/ path.');
    }

    const allowedHosts = ['firebasestorage.googleapis.com', 'storage.googleapis.com'];
    if (parsedUrl.protocol !== 'https:' || !allowedHosts.includes(parsedUrl.hostname)) {
      throw new AppError(400, 'INVALID_IMAGE_HOST', 'Uploaded images must be hosted on Firebase Storage.');
    }

    if (
      configuredBucket &&
      !rawUrl.includes(encodeURIComponent(configuredBucket)) &&
      !rawUrl.includes(configuredBucket)
    ) {
      throw new AppError(400, 'INVALID_IMAGE_BUCKET', 'Image URL does not match configured Firebase Storage bucket.');
    }

    if (rawPath) {
      if (!rawPath.startsWith(`${allowedFolder}/`) || rawPath.includes('..')) {
        throw new AppError(
          400,
          'INVALID_IMAGE_PATH',
          `Image storage path must start with "${allowedFolder}/".`
        );
      }
    }

    return { url: rawUrl, path: rawPath, alt };
  });
}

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
