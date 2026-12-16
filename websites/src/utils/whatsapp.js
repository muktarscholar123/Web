/**
 * Builds prefilled WhatsApp links using MUKSAFAL's confirmed WhatsApp number.
 * Returns null if no confirmed numeric WhatsApp number has been supplied.
 */
export function buildWhatsAppLink(whatsappNumber, { type = 'general', itemName = '', referenceNumber = '' } = {}) {
  const digits = String(whatsappNumber || '').replace(/\D/g, '');
  if (digits.length < 7) return null;

  let text =
    'Hello MUKSAFAL Agric & Trading, I would like to make an enquiry regarding your agricultural products and services.';

  if (type === 'product' && itemName) {
    text = `Hello MUKSAFAL Agric & Trading, I would like to enquire about your product: ${itemName}.`;
  } else if (type === 'service' && itemName) {
    text = `Hello MUKSAFAL Agric & Trading, I would like to enquire about your service: ${itemName}.`;
  } else if (type === 'quote') {
    text = referenceNumber
      ? `Hello MUKSAFAL Agric & Trading, I am following up on quotation request ${referenceNumber}${
          itemName ? ` for ${itemName}` : ''
        }.`
      : `Hello MUKSAFAL Agric & Trading, I would like to request a quotation${
          itemName ? ` for ${itemName}` : ''
        }.`;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isConfirmedContactValue(value) {
  const str = String(value || '').trim();
  if (!str) return false;
  if (str.startsWith('[') && str.endsWith(']')) return false;
  return true;
}

export function formatDateShort(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
