/**
 * Default fallback MUKSAFAL product catalogue (illustrative sample entries until confirmed
 * and managed by MUKSAFAL staff via Cloud Firestore & the Administrator Dashboard).
 * No invented prices or guaranteed stock claims.
 */
export const DEFAULT_PRODUCT_CATEGORIES = [
  { id: 'grains', slug: 'grains', name: 'Grains' },
  { id: 'cash-crops', slug: 'cash-crops', name: 'Cash Crops' },
  { id: 'livestock-feed', slug: 'livestock-feed', name: 'Livestock Feed' },
  { id: 'processed', slug: 'processed', name: 'Processed' },
];

export const COMMODITY_CATEGORIES = ['All', 'Grains', 'Cash Crops', 'Livestock Feed', 'Processed'];

export const COMMODITIES = [
  {
    id: 'yellow-maize',
    slug: 'yellow-maize',
    name: 'Yellow Maize (Corn)',
    categoryId: 'grains',
    category: 'Grains',
    featured: true,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Dried yellow maize kernels suited for commercial milling, food manufacturing, and feed formulation enquiries.',
    fullDescription:
      'Clean dried yellow maize kernels presented for commercial milling plants, food processors, and livestock feed producers. Exact lot origin, moisture tolerance, cleaning grade, and bagging options are confirmed directly upon enquiry with MUKSAFAL Agric & Trading.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Whole dried yellow maize kernels' },
      { label: 'Quality Standard', value: 'Aligned to buyer specification upon quotation' },
    ],
    packaging: '50 kg / 100 kg woven polypropylene bags (illustrative)',
    supplyInfo: 'Commercial bagged and bulk metric-ton enquiries supported',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-maize.jpg',
    imageAlt: 'Dried golden yellow maize kernels in a woven burlap sack with a wooden scoop',
    images: [
      {
        url: '/images/commodity-maize.jpg',
        path: null,
        alt: 'Dried golden yellow maize kernels in a woven burlap sack with a wooden scoop',
      },
      {
        url: '/images/about-storage.jpg',
        path: null,
        alt: 'Bagged agricultural grains stacked neatly on pallets for commercial dispatch',
      },
    ],
  },
  {
    id: 'white-sorghum',
    slug: 'white-sorghum',
    name: 'White Sorghum',
    categoryId: 'grains',
    category: 'Grains',
    featured: false,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Cleaned whole white sorghum grain suitable for bulk grain trading, milling, and beverage or food processing.',
    fullDescription:
      'Whole cleaned white sorghum grain prepared for wholesale grain buyers, commercial flour mills, and industrial food or beverage processors. Specific lot grades and packaging preferences are confirmed per quotation.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Cleaned whole white sorghum grain' },
    ],
    packaging: '50 kg polypropylene bags (illustrative)',
    supplyInfo: 'Available for bulk trade enquiries',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-sorghum.jpg',
    imageAlt: 'Cleaned white and cream sorghum grains in a woven basket and burlap sack',
    images: [
      {
        url: '/images/commodity-sorghum.jpg',
        path: null,
        alt: 'Cleaned white and cream sorghum grains in a woven basket and burlap sack',
      },
    ],
  },
  {
    id: 'raw-sesame-seeds',
    slug: 'raw-sesame-seeds',
    name: 'Natural Sesame Seeds',
    categoryId: 'cash-crops',
    category: 'Cash Crops',
    featured: true,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Raw natural sesame seeds intended for oil extraction, bakery supply, and wholesale commodity buyers.',
    fullDescription:
      'Raw natural sesame seeds suited for oil extraction processors, bakery suppliers, and wholesale agricultural commodity buyers. Purity level, cleaning preferences, and delivery schedules are confirmed directly with MUKSAFAL Agric & Trading.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Natural unhulled sesame seeds' },
    ],
    packaging: '50 kg woven bags (illustrative)',
    supplyInfo: 'Wholesale & bulk commercial supply enquiries',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-sesame.jpg',
    imageAlt: 'Raw natural white-tan sesame seeds displayed in a burlap pouch and bowl',
    images: [
      {
        url: '/images/commodity-sesame.jpg',
        path: null,
        alt: 'Raw natural white-tan sesame seeds displayed in a burlap pouch and bowl',
      },
      {
        url: '/images/service-quality.jpg',
        path: null,
        alt: 'Visual quality inspection of agricultural seeds in a sampling scoop',
      },
    ],
  },
  {
    id: 'dried-soybeans',
    slug: 'dried-soybeans',
    name: 'Dried Soybeans',
    categoryId: 'cash-crops',
    category: 'Cash Crops',
    featured: true,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Whole dried soybeans for crushing plants, food processors, and bulk agricultural trade supply.',
    fullDescription:
      'Whole dried soybeans intended for oil crushing facilities, food manufacturers, and animal nutrition processors. Moisture content, cleanliness, and packaging are agreed upon during quotation review.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Whole dried soybeans' },
    ],
    packaging: '50 kg / bulk bags (illustrative)',
    supplyInfo: 'Bagged and metric-ton volume enquiries accepted',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-soybeans.jpg',
    imageAlt: 'Clean dried golden-beige soybeans spilling from a natural jute sack',
    images: [
      {
        url: '/images/commodity-soybeans.jpg',
        path: null,
        alt: 'Clean dried golden-beige soybeans spilling from a natural jute sack',
      },
    ],
  },
  {
    id: 'soybean-meal',
    slug: 'soybean-meal',
    name: 'Soybean Meal',
    categoryId: 'livestock-feed',
    category: 'Livestock Feed',
    featured: false,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Protein-rich soybean meal ingredient commonly requested by commercial poultry and livestock feed mills.',
    fullDescription:
      'Soybean meal livestock feed ingredient suited for commercial poultry farms, aquaculture, and livestock feed formulators. Nutritional specifications and batch quantities are confirmed upon quotation.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Application', value: 'Livestock and poultry feed formulation' },
    ],
    packaging: '50 kg feed bags (illustrative)',
    supplyInfo: 'Bulk feed-mill enquiries welcome',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-soybean-meal.jpg',
    imageAlt: 'Coarse-ground golden-tan soybean meal feed in an open burlap bag with metal scoop',
    images: [
      {
        url: '/images/commodity-soybean-meal.jpg',
        path: null,
        alt: 'Coarse-ground golden-tan soybean meal feed in an open burlap bag with metal scoop',
      },
    ],
  },
  {
    id: 'wheat-bran',
    slug: 'wheat-bran',
    name: 'Wheat Bran',
    categoryId: 'livestock-feed',
    category: 'Livestock Feed',
    featured: false,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Fibre-rich milling by-product used in balanced animal rations and commercial livestock feed production.',
    fullDescription:
      'Natural wheat bran by-product widely utilised in livestock feed rations and commercial feed production. Confirmed packaging sizes and availability windows are provided on enquiry.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Application', value: 'Commercial animal feed rations' },
    ],
    packaging: '50 kg woven sacks (illustrative)',
    supplyInfo: 'Commercial quantities confirmed on request',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-wheat-bran.jpg',
    imageAlt: 'Natural flaky wheat bran livestock feed in an open woven sack with a wooden scoop',
    images: [
      {
        url: '/images/commodity-wheat-bran.jpg',
        path: null,
        alt: 'Natural flaky wheat bran livestock feed in an open woven sack with a wooden scoop',
      },
    ],
  },
  {
    id: 'milled-maize-flour',
    slug: 'milled-maize-flour',
    name: 'Milled Maize Flour',
    categoryId: 'processed',
    category: 'Processed',
    featured: false,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Processed maize flour for wholesale food distributors and industrial food preparation enquiries.',
    fullDescription:
      'Finely milled maize flour prepared for wholesale food distributors and institutional buyers. Fineness grade, liner packaging, and delivery terms are confirmed directly with MUKSAFAL Agric & Trading.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Finely milled maize flour' },
    ],
    packaging: '25 kg / 50 kg lined sacks (illustrative)',
    supplyInfo: 'Wholesale bagged orders on enquiry',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-maize-flour.jpg',
    imageAlt: 'Finely milled pale-yellow maize flour in a wooden bowl next to whole corn kernels',
    images: [
      {
        url: '/images/commodity-maize-flour.jpg',
        path: null,
        alt: 'Finely milled pale-yellow maize flour in a wooden bowl next to whole corn kernels',
      },
    ],
  },
  {
    id: 'dried-split-ginger',
    slug: 'dried-split-ginger',
    name: 'Dried Split Ginger',
    categoryId: 'processed',
    category: 'Processed',
    featured: false,
    isPublished: true,
    isSample: true,
    shortDescription:
      'Sun-dried split ginger slices prepared for spice processors, beverage blenders, and trade enquiries.',
    fullDescription:
      'Sun-dried split ginger prepared for commercial spice blenders, beverage processors, and wholesale buyers. Moisture limits, cut style, and batch availability are verified directly on enquiry.',
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Product Form', value: 'Sun-dried split ginger slices' },
    ],
    packaging: '25 kg / 50 kg sacks (illustrative)',
    supplyInfo: 'Commercial supply quantities confirmed on quotation',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    availability: 'Subject to confirmation',
    origin: 'To be confirmed per lot',
    image: '/images/commodity-ginger.jpg',
    imageAlt: 'Sun-dried split ginger slices arranged neatly in a woven basket beside a burlap sack',
    images: [
      {
        url: '/images/commodity-ginger.jpg',
        path: null,
        alt: 'Sun-dried split ginger slices arranged neatly in a woven basket beside a burlap sack',
      },
    ],
  },
];
