/**
 * Default fallback MUKSAFAL services (managed dynamically via Cloud Firestore & Admin Dashboard).
 * No unverified licences, export approvals, facilities, or geographic coverage claims are included.
 */
export const DEFAULT_SERVICE_CATEGORIES = [
  { id: 'agricultural-produce-sourcing', slug: 'agricultural-produce-sourcing', name: 'Agricultural Produce Sourcing' },
  { id: 'agricultural-commodity-trading', slug: 'agricultural-commodity-trading', name: 'Agricultural Commodity Trading' },
  { id: 'agricultural-logistics-and-distribution', slug: 'agricultural-logistics-and-distribution', name: 'Agricultural Logistics and Distribution' },
  { id: 'agricultural-support-services', slug: 'agricultural-support-services', name: 'Agricultural Support Services' },
];

export const SERVICES = [
  {
    id: 'agricultural-sourcing',
    slug: 'agricultural-sourcing',
    name: 'Agricultural Sourcing',
    title: 'Agricultural Sourcing',
    categoryId: 'agricultural-produce-sourcing',
    category: 'Agricultural Produce Sourcing',
    icon: 'sprout',
    featured: true,
    isPublished: true,
    shortDescription:
      'Connecting commercial buyers with agricultural produce sourced according to agreed commodity requirements.',
    fullDescription:
      'We work with commercial buyers to define commodity requirements and coordinate agricultural sourcing based on target specifications, seasonal availability, and order volumes.',
    processSteps: [
      'Share your required agricultural product, specification expectations, and target quantity.',
      'Our team assesses current seasonal availability and aligns on quality and packaging parameters.',
      'Receive a structured commercial quotation outlining confirmed terms prior to fulfilment.',
    ],
    benefits: [
      'Requirement-led sourcing across grains, cash crops, feed ingredients, and processed produce',
      'Clear specification discussion prior to commercial commitment',
      'Structured supplier coordination',
    ],
    highlights: [
      'Requirement-led sourcing across grains, cash crops, feed ingredients, and processed produce',
      'Specification discussion prior to commercial commitment',
      'Structured supplier coordination (specific sourcing regions to be confirmed)',
    ],
    coverage: 'Sourcing areas and seasonal availability are confirmed directly per enquiry.',
    image: '/images/hero-agriculture.jpg',
    imageAlt: 'Sunlit agricultural farmland with healthy crop rows stretching to the horizon',
    images: [
      {
        url: '/images/hero-agriculture.jpg',
        path: null,
        alt: 'Sunlit agricultural farmland with healthy crop rows stretching to the horizon',
      },
    ],
    ctaLabel: 'Enquire About This Service',
  },
  {
    id: 'bulk-commodity-trading',
    slug: 'bulk-commodity-trading',
    name: 'Bulk Commodity Trading',
    title: 'Bulk Commodity Trading',
    categoryId: 'agricultural-commodity-trading',
    category: 'Agricultural Commodity Trading',
    icon: 'package',
    featured: true,
    isPublished: true,
    shortDescription:
      'Facilitating commercial-scale agricultural commodity purchases for wholesalers, processors, and trade buyers.',
    fullDescription:
      'Our bulk commodity trading service supports businesses seeking wholesale volumes in metric tons or bagged consignments, with clear quotation workflows tailored to each enquiry.',
    processSteps: [
      'Submit a quotation request specifying commodity, estimated volume, unit, and delivery location.',
      'Review transparent commercial terms, packaging format, and scheduling directly with MUKSAFAL.',
      'Proceed with coordinated preparation and handover once commercial terms are agreed.',
    ],
    benefits: [
      'Wholesale enquiry support for processors, feed mills, and trade buyers',
      'Flexible volume enquiries in metric tons or standard bags',
      'Commercial terms, pricing, and availability confirmed directly on quotation',
    ],
    highlights: [
      'Wholesale enquiry support for processors, feed mills, and trade buyers',
      'Flexible volume enquiries in metric tons or standard bags',
      'Commercial terms, pricing, and availability confirmed on direct quotation',
    ],
    coverage: 'Commercial trade terms and supply capacity are confirmed directly per quotation.',
    image: '/images/about-storage.jpg',
    imageAlt: 'Neatly stacked woven agricultural commodity sacks stored on wooden pallets in a clean warehouse',
    images: [
      {
        url: '/images/about-storage.jpg',
        path: null,
        alt: 'Neatly stacked woven agricultural commodity sacks stored on wooden pallets in a clean warehouse',
      },
    ],
    ctaLabel: 'Enquire About This Service',
  },
  {
    id: 'supply-chain-logistics',
    slug: 'supply-chain-logistics',
    name: 'Supply Chain & Logistics',
    title: 'Supply Chain & Logistics',
    categoryId: 'agricultural-logistics-and-distribution',
    category: 'Agricultural Logistics and Distribution',
    icon: 'truck',
    featured: true,
    isPublished: true,
    shortDescription:
      'Coordinating packaging, aggregation, and delivery planning from dispatch point to agreed destinations.',
    fullDescription:
      'We support organised supply chain coordination so bulk orders are prepared, packaged, and scheduled for transport in line with the buyer’s agreed delivery location and timeline.',
    processSteps: [
      'Confirm delivery destination, unloading constraints, and preferred dispatch timeframe.',
      'Prepare agreed bagging, palletisation, and dispatch documentation.',
      'Coordinate freight scheduling and communication through to delivery handover.',
    ],
    benefits: [
      'Dispatch planning aligned with buyer delivery schedules',
      'Standardised bagging and bulk handling options discussed per order',
      'Clear communication from loading point to destination',
    ],
    highlights: [
      'Dispatch planning aligned with buyer delivery schedules',
      'Standardised bagging and bulk handling options discussed per order',
      'Coverage areas and transport arrangements confirmed per enquiry',
    ],
    coverage: 'Delivery routes and regional coverage are confirmed per customer enquiry.',
    image: '/images/service-logistics.jpg',
    imageAlt: 'Freight transport vehicles being loaded with palletised agricultural grain sacks at a depot',
    images: [
      {
        url: '/images/service-logistics.jpg',
        path: null,
        alt: 'Freight transport vehicles being loaded with palletised agricultural grain sacks at a depot',
      },
    ],
    ctaLabel: 'Enquire About This Service',
  },
  {
    id: 'quality-control-export',
    slug: 'quality-control-export',
    name: 'Quality Control & Export',
    title: 'Quality Control & Export',
    categoryId: 'agricultural-support-services',
    category: 'Agricultural Support Services',
    icon: 'shield',
    featured: true,
    isPublished: true,
    shortDescription:
      'Supporting visual checks, specification alignment, and export-readiness preparation where applicable.',
    fullDescription:
      'Quality consistency matters in agricultural trade. We focus on clear product specifications, careful handling, and documentation planning for trade and export-oriented buyers.',
    processSteps: [
      'Document agreed cleanliness, moisture, and packaging requirements upfront.',
      'Perform lot-level visual sampling and handling verification prior to dispatch.',
      'Align on required trade or export documentation per transaction where applicable.',
    ],
    benefits: [
      'Specification checks aligned with buyer-provided requirements',
      'Moisture, cleanliness, and packaging standards discussed prior to fulfilment',
      'Structured documentation planning for trade buyers',
    ],
    highlights: [
      'Specification checks aligned with buyer-provided requirements',
      'Moisture, cleanliness, and packaging standards discussed prior to fulfilment',
      'Export scope, documentation, and compliance requirements confirmed per transaction',
    ],
    coverage: 'Inspection scope and export documentation support are confirmed per transaction.',
    image: '/images/service-quality.jpg',
    imageAlt: 'Agricultural quality inspector examining harvested grains in a stainless steel sampling scoop',
    images: [
      {
        url: '/images/service-quality.jpg',
        path: null,
        alt: 'Agricultural quality inspector examining harvested grains in a stainless steel sampling scoop',
      },
    ],
    ctaLabel: 'Enquire About This Service',
  },
];
