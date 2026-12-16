/**
 * Seeds default agricultural product & service categories into Cloud Firestore.
 * Run: npm run seed:categories (from backend/)
 */
import { FieldValue, getDb } from '../config/firebaseAdmin.js';

export const DEFAULT_CATEGORIES = [
  {
    id: 'grains-cereals',
    name: 'Grains & Cereals',
    type: 'product',
    description: 'Maize, sorghum, millet, rice, wheat, and staple cereal grains.',
    icon: 'wheat',
    sortOrder: 1,
  },
  {
    id: 'cash-crops-oilseeds',
    name: 'Cash Crops & Oilseeds',
    type: 'product',
    description: 'Sesame seeds, soybeans, groundnuts, cocoa, cashew, hibiscus, and ginger.',
    icon: 'sprout',
    sortOrder: 2,
  },
  {
    id: 'livestock-feed',
    name: 'Livestock & Animal Feed',
    type: 'product',
    description: 'Soybean meal, wheat bran, maize offal, poultry feed, and concentrates.',
    icon: 'package',
    sortOrder: 3,
  },
  {
    id: 'processed-produce',
    name: 'Processed Agricultural Goods',
    type: 'product',
    description: 'Milled flours, dried spices, vegetable oils, and value-added agro-products.',
    icon: 'factory',
    sortOrder: 4,
  },
  {
    id: 'fresh-produce-tubers',
    name: 'Fresh Produce & Tubers',
    type: 'product',
    description: 'Yam, cassava, onions, tomatoes, peppers, fruits, and seasonal farm produce.',
    icon: 'leaf',
    sortOrder: 5,
  },
  {
    id: 'seeds-inputs',
    name: 'Seeds, Fertilisers & Farm Inputs',
    type: 'product',
    description: 'Certified seeds, organic and mineral fertilisers, and crop protection inputs.',
    icon: 'flower',
    sortOrder: 6,
  },
  {
    id: 'agro-logistics-haulage',
    name: 'Agro Logistics & Haulage',
    type: 'service',
    description: 'Bulk farm-to-market transport, flatbed haulage, and regional commodity delivery.',
    icon: 'truck',
    sortOrder: 7,
  },
  {
    id: 'mechanisation-equipment',
    name: 'Tractor & Farm Mechanisation',
    type: 'service',
    description: 'Tractor hire, ploughing, harvesting, threshing, and agricultural machinery services.',
    icon: 'tractor',
    sortOrder: 8,
  },
  {
    id: 'storage-aggregation',
    name: 'Storage, Milling & Aggregation',
    type: 'service',
    description: 'Warehouse storage, grain drying, cleaning, bagging, and commercial milling.',
    icon: 'warehouse',
    sortOrder: 9,
  },
  {
    id: 'agronomy-quality-services',
    name: 'Agronomy, Testing & Inspection',
    type: 'service',
    description: 'Soil testing, moisture grading, quality inspection, and farm advisory services.',
    icon: 'shield',
    sortOrder: 10,
  },
];

async function run() {
  const db = getDb();
  const batch = db.batch();

  for (const cat of DEFAULT_CATEGORIES) {
    const ref = db.collection('categories').doc(cat.id);
    batch.set(
      ref,
      {
        ...cat,
        isActive: true,
        updatedAt: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }

  await batch.commit();
  console.log(`Seeded ${DEFAULT_CATEGORIES.length} marketplace categories successfully.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch((err) => {
    console.error('Failed to seed categories:', err.message);
    process.exit(1);
  });
}
