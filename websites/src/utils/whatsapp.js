export function buildWhatsAppLink(whatsappNumber, listingTitle) {
  const digits = String(whatsappNumber || '').replace(/\D/g, '');
  if (digits.length < 7) return null;

  const message = `Hello, I saw your listing "${listingTitle}" on the MUKSAFAL Agric & Trading Marketplace and would like to enquire about availability and terms.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatListingPrice(listing) {
  if (!listing) return 'Negotiable';
  if (listing.priceType === 'negotiable' || listing.price === null || listing.price === undefined) {
    return 'Negotiable';
  }
  const currency = listing.currency || 'NGN';
  const symbol = currency === 'USD' ? '$' : '₦';
  const formatted = Number(listing.price).toLocaleString('en-US', {
    maximumFractionDigits: 2,
  });
  return listing.unit ? `${symbol}${formatted} / ${listing.unit}` : `${symbol}${formatted}`;
}

export function formatDateShort(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
