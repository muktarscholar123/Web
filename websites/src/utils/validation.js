/**
 * Client-side validation utilities for the quote and contact forms.
 * Validation runs entirely in the browser; no data is transmitted or persisted.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(String(email || '').trim());
}

export function validatePositiveQuantity(value) {
  const raw = String(value ?? '').trim();
  if (!raw) {
    return 'Please enter an estimated quantity.';
  }

  // Reject non-numeric strings cleanly
  if (!/^-?\d+(\.\d+)?$/.test(raw)) {
    return 'Quantity must be a valid number.';
  }

  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 'Quantity must be a number greater than zero.';
  }

  return '';
}

export function validateQuoteForm(values) {
  const errors = {};

  if (!String(values.fullName || '').trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = String(values.email || '').trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  const phone = String(values.phone || '').trim();
  if (!phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a phone number with at least 7 digits.';
  }

  if (!String(values.commodity || '').trim()) {
    errors.commodity = 'Please select or enter a commodity.';
  }

  const quantityError = validatePositiveQuantity(values.quantity);
  if (quantityError) {
    errors.quantity = quantityError;
  }

  if (!String(values.unit || '').trim()) {
    errors.unit = 'Please choose a quantity unit.';
  }

  if (!String(values.deliveryLocation || '').trim()) {
    errors.deliveryLocation = 'Please specify the expected delivery location.';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};

  if (!String(values.fullName || '').trim()) {
    errors.fullName = 'Please enter your name.';
  }

  const email = String(values.email || '').trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!String(values.subject || '').trim()) {
    errors.subject = 'Please enter a subject for your enquiry.';
  }

  const message = String(values.message || '').trim();
  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Please provide a brief message of at least 10 characters.';
  }

  return errors;
}
