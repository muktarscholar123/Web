/**
 * Illustrative sample commodity dataset for frontend demonstration.
 * Per CONTENT_GUIDELINES.md & SYSTEM_DESIGN_FRONTEND.md:
 * - Clearly marked as illustrative examples until confirmed by MUKSAFAL Agric & Trading.
 * - No invented prices, guaranteed stock figures, or unverified origin claims.
 */
export const COMMODITY_CATEGORIES = [
  'All',
  'Grains',
  'Cash Crops',
  'Livestock Feed',
  'Processed',
];

export const COMMODITIES = [
  {
    id: 'yellow-maize',
    name: 'Yellow Maize (Corn)',
    category: 'Grains',
    featured: true,
    isSample: true,
    shortDescription:
      'Dried yellow maize kernels suited for commercial milling, food manufacturing, and feed formulation enquiries.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg / 100 kg woven bags (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-maize.jpg',
    imageAlt: 'Dried golden yellow maize kernels in a woven burlap sack with a wooden scoop',
  },
  {
    id: 'white-sorghum',
    name: 'White Sorghum',
    category: 'Grains',
    featured: false,
    isSample: true,
    shortDescription:
      'Cleaned whole white sorghum grain suitable for bulk grain trading, milling, and beverage or food processing.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg polypropylene bags (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-sorghum.jpg',
    imageAlt: 'Cleaned white and cream sorghum grains in a woven basket and burlap sack',
  },
  {
    id: 'raw-sesame-seeds',
    name: 'Natural Sesame Seeds',
    category: 'Cash Crops',
    featured: true,
    isSample: true,
    shortDescription:
      'Raw natural sesame seeds intended for oil extraction, bakery supply, and wholesale commodity buyers.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg woven bags (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-sesame.jpg',
    imageAlt: 'Raw natural white-tan sesame seeds displayed in a burlap pouch and bowl',
  },
  {
    id: 'dried-soybeans',
    name: 'Dried Soybeans',
    category: 'Cash Crops',
    featured: true,
    isSample: true,
    shortDescription:
      'Whole dried soybeans for crushing plants, food processors, and bulk agricultural trade supply.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg / bulk bags (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-soybeans.jpg',
    imageAlt: 'Clean dried golden-beige soybeans spilling from a natural jute sack',
  },
  {
    id: 'soybean-meal',
    name: 'Soybean Meal',
    category: 'Livestock Feed',
    featured: false,
    isSample: true,
    shortDescription:
      'Protein-rich soybean meal ingredient commonly requested by commercial poultry and livestock feed mills.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg feed bags (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-soybean-meal.jpg',
    imageAlt: 'Coarse-ground golden-tan soybean meal feed in an open burlap bag with metal scoop',
  },
  {
    id: 'wheat-bran',
    name: 'Wheat Bran',
    category: 'Livestock Feed',
    featured: false,
    isSample: true,
    shortDescription:
      'Fibre-rich milling by-product used in balanced animal rations and commercial livestock feed production.',
    origin: 'To be confirmed per lot',
    packaging: '50 kg woven sacks (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-wheat-bran.jpg',
    imageAlt: 'Natural flaky wheat bran livestock feed in an open woven sack with a wooden scoop',
  },
  {
    id: 'milled-maize-flour',
    name: 'Milled Maize Flour',
    category: 'Processed',
    featured: false,
    isSample: true,
    shortDescription:
      'Processed maize flour for wholesale food distributors and industrial food preparation enquiries.',
    origin: 'To be confirmed per lot',
    packaging: '25 kg / 50 kg lined sacks (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-maize-flour.jpg',
    imageAlt: 'Finely milled pale-yellow maize flour in a wooden bowl next to whole corn kernels',
  },
  {
    id: 'dried-split-ginger',
    name: 'Dried Split Ginger',
    category: 'Processed',
    featured: false,
    isSample: true,
    shortDescription:
      'Sun-dried split ginger slices prepared for spice processors, beverage blenders, and trade enquiries.',
    origin: 'To be confirmed per lot',
    packaging: '25 kg / 50 kg sacks (illustrative)',
    availability: 'Subject to confirmation',
    image: '/images/commodity-ginger.jpg',
    imageAlt: 'Sun-dried split ginger slices arranged neatly in a woven basket beside a burlap sack',
  },
];
