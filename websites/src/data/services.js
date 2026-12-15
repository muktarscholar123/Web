/**
 * Core services documented in SRS_FRONTEND.md & SITE_MAP_AND_PAGE_SPECIFICATIONS.md.
 * No unverified licences, facilities, export approvals, or geographic claims are included.
 */
export const SERVICES = [
  {
    id: 'agricultural-sourcing',
    title: 'Agricultural Sourcing',
    icon: 'sprout',
    shortDescription:
      'Connecting commercial buyers with agricultural produce sourced according to agreed commodity requirements.',
    fullDescription:
      'We work with commercial buyers to define commodity requirements and coordinate agricultural sourcing based on target specifications, seasonal availability, and order volumes.',
    highlights: [
      'Requirement-led sourcing across grains, cash crops, feed ingredients, and processed produce',
      'Specification discussion prior to commercial commitment',
      'Structured supplier coordination (specific sourcing regions to be confirmed)',
    ],
    image: '/images/hero-agriculture.jpg',
    imageAlt: 'Sunlit agricultural farmland with healthy crop rows stretching to the horizon',
    ctaLabel: 'Discuss Sourcing Needs',
  },
  {
    id: 'bulk-commodity-trading',
    title: 'Bulk Commodity Trading',
    icon: 'package',
    shortDescription:
      'Facilitating commercial-scale agricultural commodity purchases for wholesalers, processors, and trade buyers.',
    fullDescription:
      'Our bulk commodity trading service supports businesses seeking wholesale volumes in metric tons or bagged consignments, with clear quotation workflows tailored to each enquiry.',
    highlights: [
      'Wholesale enquiry support for processors, feed mills, and trade buyers',
      'Flexible volume enquiries in metric tons or standard bags',
      'Commercial terms, pricing, and availability confirmed on direct quotation',
    ],
    image: '/images/about-storage.jpg',
    imageAlt: 'Neatly stacked woven agricultural commodity sacks stored on wooden pallets in a clean warehouse',
    ctaLabel: 'Request a Bulk Quote',
  },
  {
    id: 'supply-chain-logistics',
    title: 'Supply Chain & Logistics',
    icon: 'truck',
    shortDescription:
      'Coordinating packaging, aggregation, and delivery planning from dispatch point to agreed destinations.',
    fullDescription:
      'We support organised supply chain coordination so bulk orders are prepared, packaged, and scheduled for transport in line with the buyer’s agreed delivery location and timeline.',
    highlights: [
      'Dispatch planning aligned with buyer delivery schedules',
      'Standardised bagging and bulk handling options discussed per order',
      'Coverage areas and transport arrangements confirmed per enquiry',
    ],
    image: '/images/service-logistics.jpg',
    imageAlt: 'Freight transport vehicles being loaded with palletised agricultural grain sacks at a depot',
    ctaLabel: 'Plan a Delivery Enquiry',
  },
  {
    id: 'quality-control-export',
    title: 'Quality Control & Export',
    icon: 'shield',
    shortDescription:
      'Supporting visual checks, specification alignment, and export-readiness preparation where applicable.',
    fullDescription:
      'Quality consistency matters in agricultural trade. We focus on clear product specifications, careful handling, and documentation planning for trade and export-oriented buyers.',
    highlights: [
      'Specification checks aligned with buyer-provided requirements',
      'Moisture, cleanliness, and packaging standards discussed prior to fulfilment',
      'Export scope, documentation, and compliance requirements confirmed per transaction',
    ],
    image: '/images/service-quality.jpg',
    imageAlt: 'Agricultural quality inspector examining harvested grains in a stainless steel sampling scoop',
    ctaLabel: 'Enquire About Specifications',
  },
];
