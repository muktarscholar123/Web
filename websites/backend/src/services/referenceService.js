import crypto from 'node:crypto';

/**
 * Generates a unique, human-readable quote reference number, e.g. MUK-QT-20261216-4F9A.
 */
export function generateQuoteReference(date = new Date()) {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `MUK-QT-${yyyy}${mm}${dd}-${suffix}`;
}
