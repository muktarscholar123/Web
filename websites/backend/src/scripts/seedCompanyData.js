/**
 * Seeds initial MUKSAFAL product categories, service categories, illustrative sample products,
 * core services, and editable company content into Cloud Firestore.
 * Run: cd backend && npm run seed:company
 */
import { FieldValue, getDb } from '../config/firebaseAdmin.js';

const PRODUCT_CATEGORIES = [
  { id: 'grains', name: 'Grains', description: 'Maize, sorghum, and cereal grain crops.', sortOrder: 1 },
  { id: 'cash-crops', name: 'Cash Crops', description: 'Sesame seeds, soybeans, and oilseeds.', sortOrder: 2 },
  { id: 'livestock-feed', name: 'Livestock Feed', description: 'Soybean meal, wheat bran, and animal feed ingredients.', sortOrder: 3 },
  { id: 'processed', name: 'Processed', description: 'Milled flours, dried ginger, and value-added agro-produce.', sortOrder: 4 },
  { id: 'other-agricultural-products', name: 'Other Agricultural Products', description: 'Additional agricultural products confirmed by MUKSAFAL.', sortOrder: 5 },
];

const SERVICE_CATEGORIES = [
  { id: 'agricultural-produce-sourcing', name: 'Agricultural Produce Sourcing', description: 'Requirement-led produce sourcing.', sortOrder: 1 },
  { id: 'agricultural-commodity-trading', name: 'Agricultural Commodity Trading', description: 'Commercial bulk trading and wholesale supply.', sortOrder: 2 },
  { id: 'agricultural-logistics-and-distribution', name: 'Agricultural Logistics and Distribution', description: 'Bagging, aggregation, and delivery coordination.', sortOrder: 3 },
  { id: 'agricultural-support-services', name: 'Agricultural Support Services', description: 'Quality specification alignment and export preparation.', sortOrder: 4 },
];

const SAMPLE_PRODUCTS = [
  {
    id: 'yellow-maize',
    slug: 'yellow-maize',
    name: 'Yellow Maize (Corn)',
    categoryId: 'grains',
    category: 'Grains',
    shortDescription: 'Dried yellow maize kernels suited for commercial milling, food manufacturing, and feed formulation enquiries.',
    fullDescription: 'Clean dried yellow maize kernels sourced for commercial grain buyers, food processors, and livestock feed mills. Final moisture, grading, origin, and packaging specifications are confirmed directly upon enquiry.',
    images: [{ url: '/images/commodity-maize.jpg', path: null, alt: 'Dried golden yellow maize kernels in a woven burlap sack with a wooden scoop' }],
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Grade / Moisture', value: 'Confirmed per buyer specification' },
    ],
    packaging: '50 kg / 100 kg woven bags (illustrative)',
    supplyInfo: 'Bulk & bagged commercial enquiries supported',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    featured: true,
    isPublished: true,
    isSample: true,
    sortOrder: 1,
  },
  {
    id: 'raw-sesame-seeds',
    slug: 'raw-sesame-seeds',
    name: 'Natural Sesame Seeds',
    categoryId: 'cash-crops',
    category: 'Cash Crops',
    shortDescription: 'Raw natural sesame seeds intended for oil extraction, bakery supply, and wholesale commodity buyers.',
    fullDescription: 'Natural raw sesame seeds prepared for wholesale trade enquiries, oil crushing plants, and commercial food processors. Purity, cleaning method, and batch availability are confirmed directly by MUKSAFAL Agric & Trading.',
    images: [{ url: '/images/commodity-sesame.jpg', path: null, alt: 'Raw natural white-tan sesame seeds displayed in a burlap pouch and bowl' }],
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Cleaning Level', value: 'Confirmed per buyer specification' },
    ],
    packaging: '50 kg woven bags (illustrative)',
    supplyInfo: 'Wholesale enquiries welcome',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    featured: true,
    isPublished: true,
    isSample: true,
    sortOrder: 2,
  },
  {
    id: 'dried-soybeans',
    slug: 'dried-soybeans',
    name: 'Dried Soybeans',
    categoryId: 'cash-crops',
    category: 'Cash Crops',
    shortDescription: 'Whole dried soybeans for crushing plants, food processors, and bulk agricultural trade supply.',
    fullDescription: 'Whole dried soybeans suited for oil extraction, food processing, and livestock feed manufacturing. Lot specifications and delivery schedules are confirmed on quotation.',
    images: [{ url: '/images/commodity-soybeans.jpg', path: null, alt: 'Clean dried golden-beige soybeans spilling from a natural jute sack' }],
    specifications: [
      { label: 'Origin', value: 'To be confirmed per supply lot' },
      { label: 'Form', value: 'Whole dried beans' },
    ],
    packaging: '50 kg / bulk bags (illustrative)',
    supplyInfo: 'Metric ton and bagged quantities on request',
    availabilityStatus: 'upon_enquiry',
    availabilityText: 'Subject to confirmation',
    featured: true,
    isPublished: true,
    isSample: true,
    sortOrder: 3,
  },
];

const CORE_SERVICES = [
  {
    id: 'agricultural-sourcing',
    slug: 'agricultural-sourcing',
    name: 'Agricultural Sourcing',
    categoryId: 'agricultural-produce-sourcing',
    category: 'Agricultural Produce Sourcing',
    icon: 'sprout',
    shortDescription: 'Connecting commercial buyers with agricultural produce sourced according to agreed commodity requirements.',
    fullDescription: 'We work with commercial buyers to define commodity requirements and coordinate agricultural sourcing based on target specifications, seasonal availability, and order volumes.',
    images: [{ url: '/images/hero-agriculture.jpg', path: null, alt: 'Sunlit agricultural farmland with healthy crop rows stretching to the horizon' }],
    processSteps: [
      'Review buyer commodity specifications, target volume, and preferred delivery window.',
      'Coordinate sourcing against confirmed seasonal availability and quality expectations.',
      'Prepare a clear commercial quotation before any fulfilment commitment.',
    ],
    benefits: [
      'Requirement-led sourcing across grains, cash crops, feed ingredients, and processed produce',
      'Specification alignment prior to commercial commitment',
      'Structured supplier coordination',
    ],
    coverage: 'Sourcing coverage confirmed directly per enquiry',
    ctaLabel: 'Enquire About Sourcing',
    featured: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    id: 'bulk-commodity-trading',
    slug: 'bulk-commodity-trading',
    name: 'Bulk Commodity Trading',
    categoryId: 'agricultural-commodity-trading',
    category: 'Agricultural Commodity Trading',
    icon: 'package',
    shortDescription: 'Facilitating commercial-scale agricultural commodity purchases for wholesalers, processors, and trade buyers.',
    fullDescription: 'Our bulk commodity trading service supports businesses seeking wholesale volumes in metric tons or bagged consignments, with clear quotation workflows tailored to each enquiry.',
    images: [{ url: '/images/about-storage.jpg', path: null, alt: 'Neatly stacked woven agricultural commodity sacks stored on wooden pallets' }],
    processSteps: [
      'Submit target commodity, quantity, unit, and delivery destination.',
      'Confirm pricing, packaging, and commercial terms directly with MUKSAFAL.',
      'Coordinate dispatch schedule and documentation upon agreement.',
    ],
    benefits: [
      'Wholesale enquiry support for processors, feed mills, and trade buyers',
      'Flexible volume enquiries in metric tons or standard bags',
      'Direct quotation transparency',
    ],
    coverage: 'Commercial trade terms confirmed per quotation',
    ctaLabel: 'Request a Bulk Quote',
    featured: true,
    isPublished: true,
    sortOrder: 2,
  },
  {
    id: 'supply-chain-logistics',
    slug: 'supply-chain-logistics',
    name: 'Supply Chain & Logistics',
    categoryId: 'agricultural-logistics-and-distribution',
    category: 'Agricultural Logistics and Distribution',
    icon: 'truck',
    shortDescription: 'Coordinating packaging, aggregation, and delivery planning from dispatch point to agreed destinations.',
    fullDescription: 'We support organised supply chain coordination so bulk orders are prepared, packaged, and scheduled for transport in line with the buyer’s agreed delivery location and timeline.',
    images: [{ url: '/images/service-logistics.jpg', path: null, alt: 'Freight transport vehicles being loaded with palletised agricultural grain sacks' }],
    processSteps: [
      'Confirm destination, unloading requirements, and preferred schedule.',
      'Prepare standardised bagging and dispatch documentation.',
      'Coordinate haulage and communication through delivery handover.',
    ],
    benefits: [
      'Dispatch planning aligned with buyer delivery schedules',
      'Standardised bagging and bulk handling options',
      'Clear communication from aggregation to delivery',
    ],
    coverage: 'Delivery routes and coverage areas confirmed per enquiry',
    ctaLabel: 'Enquire About Logistics',
    featured: true,
    isPublished: true,
    sortOrder: 3,
  },
  {
    id: 'quality-control-export',
    slug: 'quality-control-export',
    name: 'Quality Control & Export',
    categoryId: 'agricultural-support-services',
    category: 'Agricultural Support Services',
    icon: 'shield',
    shortDescription: 'Supporting visual checks, specification alignment, and export-readiness preparation where applicable.',
    fullDescription: 'Quality consistency matters in agricultural trade. We focus on clear product specifications, careful handling, and documentation planning for trade and export-oriented buyers.',
    images: [{ url: '/images/service-quality.jpg', path: null, alt: 'Agricultural quality inspector examining harvested grains in a stainless steel scoop' }],
    processSteps: [
      'Agree on target moisture, cleanliness, and packaging standards upfront.',
      'Conduct lot-level visual inspection and sampling checks prior to dispatch.',
      'Confirm export documentation and compliance scope per transaction where applicable.',
    ],
    benefits: [
      'Specification checks aligned with buyer-provided requirements',
      'Careful moisture, cleanliness, and packaging attention',
      'Structured trade documentation planning',
    ],
    coverage: 'Export scope confirmed directly per transaction',
    ctaLabel: 'Enquire About Quality Standards',
    featured: true,
    isPublished: true,
    sortOrder: 4,
  },
];

async function run() {
  const db = getDb();
  const batch = db.batch();

  PRODUCT_CATEGORIES.forEach((cat) => {
    batch.set(
      db.collection('productCategories').doc(cat.id),
      { ...cat, slug: cat.id, isActive: true, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  });

  SERVICE_CATEGORIES.forEach((cat) => {
    batch.set(
      db.collection('serviceCategories').doc(cat.id),
      { ...cat, slug: cat.id, isActive: true, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  });

  SAMPLE_PRODUCTS.forEach((prod) => {
    batch.set(
      db.collection('products').doc(prod.id),
      { ...prod, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  });

  CORE_SERVICES.forEach((svc) => {
    batch.set(
      db.collection('services').doc(svc.id),
      { ...svc, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  });

  batch.set(
    db.collection('siteContent').doc('company'),
    {
      companyName: 'MUKSAFAL Agric & Trading',
      tagline: 'Agricultural Sourcing & Bulk Commodity Trading',
      heroHeadline: 'Dependable Agricultural Sourcing and Bulk Commodity Trading',
      heroIntro: 'Supporting commercial buyers, processors, and trade partners with structured agricultural sourcing, bulk commodity supply, logistics coordination, and quality-focused handling.',
      shortDescription: 'Focused on structured agricultural sourcing, bulk commodity trading, supply chain coordination, and quality-focused trade operations.',
      aboutIntro: 'MUKSAFAL Agric & Trading is an agricultural business presenting its own agricultural products and trading services with a commitment to clarity, reliability, and quality.',
      aboutBackground: '[Company background placeholder: Update this section via Admin Dashboard -> Website Content with approved history and founding facts supplied by MUKSAFAL Agric & Trading.]',
      mission: '[Mission statement pending owner approval — editable via Admin Dashboard -> Website Content.]',
      vision: '[Vision statement pending owner approval — editable via Admin Dashboard -> Website Content.]',
      businessObjectives: [
        'Supply agricultural products aligned with agreed commercial buyer specifications.',
        'Coordinate dependable agricultural sourcing and logistics support.',
        'Build transparent, long-term trading relationships with buyers and business partners.',
      ],
      tradingApproach: 'Every enquiry begins with clear alignment on product specifications, packaging, volume expectations, and delivery planning before commercial commitments are finalised.',
      contact: {
        phone: '[Official phone number — to be confirmed]',
        email: '[Official email address — to be confirmed]',
        whatsappNumber: '',
        address: '[Official office address — to be confirmed]',
        businessHours: '[Business hours — to be confirmed]',
        mapEmbedUrl: '',
      },
      socialLinks: { facebook: '', instagram: '', linkedin: '', x: '' },
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  await batch.commit();
  console.log('Seeded MUKSAFAL productCategories, serviceCategories, products, services, and siteContent.');
}

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
