import { z } from 'zod';
import {
  sanitizeMultilineText,
  sanitizePhone,
  sanitizeText,
  sanitizeWhatsapp,
  slugify,
} from '../utils/sanitize.js';

const cleanString = (min, max) =>
  z
    .string()
    .transform((v) => sanitizeText(v))
    .refine((v) => v.length >= min, { message: `Must be at least ${min} characters.` })
    .refine((v) => v.length <= max, { message: `Must be at most ${max} characters.` });

const optionalCleanString = (max) =>
  z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizeText(v || ''))
    .refine((v) => v.length <= max, { message: `Must be at most ${max} characters.` });

const cleanMultiline = (min, max) =>
  z
    .string()
    .transform((v) => sanitizeMultilineText(v))
    .refine((v) => v.length >= min, { message: `Must be at least ${min} characters.` })
    .refine((v) => v.length <= max, { message: `Must be at most ${max} characters.` });

const imageSchema = z.object({
  url: z.string().min(4).max(1000),
  path: z.string().max(300).nullable().optional().default(null),
  alt: z.string().max(160).optional().default('MUKSAFAL Agric & Trading image'),
});

const specItemSchema = z.object({
  label: cleanString(1, 80),
  value: cleanString(1, 200),
});

export const productSchema = z
  .object({
    name: cleanString(2, 120),
    slug: z
      .string()
      .optional()
      .transform((v) => (v ? slugify(v) : '')),
    shortDescription: cleanString(10, 320),
    fullDescription: cleanMultiline(10, 4000),
    categoryId: optionalCleanString(80),
    category: cleanString(2, 80),
    images: z.array(imageSchema).max(8, 'At most 8 images are allowed.').optional().default([]),
    specifications: z.array(specItemSchema).max(20).optional().default([]),
    packaging: optionalCleanString(200),
    supplyInfo: optionalCleanString(200),
    availabilityStatus: z
      .enum(['available', 'seasonal', 'upon_enquiry', 'unavailable'])
      .optional()
      .default('upon_enquiry'),
    availabilityText: optionalCleanString(120),
    featured: z.boolean().optional().default(false),
    isPublished: z.boolean().optional().default(true),
    isSample: z.boolean().optional().default(false),
    sortOrder: z.number().int().min(0).max(9999).optional().default(10),
  })
  .strict();

export const updateProductSchema = productSchema.partial().strict();

export const serviceSchema = z
  .object({
    name: cleanString(2, 120),
    slug: z
      .string()
      .optional()
      .transform((v) => (v ? slugify(v) : '')),
    shortDescription: cleanString(10, 320),
    fullDescription: cleanMultiline(10, 4000),
    categoryId: optionalCleanString(80),
    category: optionalCleanString(80),
    icon: z
      .enum(['sprout', 'package', 'truck', 'shield', 'wheat', 'clipboard'])
      .optional()
      .default('sprout'),
    images: z.array(imageSchema).max(6, 'At most 6 images are allowed.').optional().default([]),
    processSteps: z.array(cleanString(3, 250)).max(12).optional().default([]),
    benefits: z.array(cleanString(3, 250)).max(12).optional().default([]),
    coverage: optionalCleanString(250),
    ctaLabel: optionalCleanString(60),
    featured: z.boolean().optional().default(true),
    isPublished: z.boolean().optional().default(true),
    sortOrder: z.number().int().min(0).max(9999).optional().default(10),
  })
  .strict();

export const updateServiceSchema = serviceSchema.partial().strict();

export const categorySchema = z
  .object({
    kind: z.enum(['product', 'service']),
    name: cleanString(2, 80),
    slug: z
      .string()
      .optional()
      .transform((v) => (v ? slugify(v) : '')),
    description: optionalCleanString(300),
    sortOrder: z.number().int().min(0).max(999).optional().default(10),
    isActive: z.boolean().optional().default(true),
  })
  .strict();

export const updateCategorySchema = z
  .object({
    kind: z.enum(['product', 'service']),
    name: cleanString(2, 80).optional(),
    description: optionalCleanString(300).optional(),
    sortOrder: z.number().int().min(0).max(999).optional(),
    isActive: z.boolean().optional(),
  })
  .strict();

const STATUS_VALUES = ['New', 'In Progress', 'Responded', 'Completed', 'Closed'];

export const createEnquirySchema = z
  .object({
    enquiryType: z.enum(['general', 'product', 'service']).optional().default('general'),
    customerName: cleanString(2, 100),
    email: z.string().trim().email('Please provide a valid email address.').max(120),
    phone: z
      .string()
      .optional()
      .default('')
      .transform((v) => sanitizePhone(v || ''))
      .refine((v) => v === '' || (v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15), {
        message: 'Phone number must contain between 7 and 15 digits.',
      }),
    subject: cleanString(3, 150),
    itemOfInterest: optionalCleanString(120),
    itemSlug: z.string().max(100).nullable().optional().default(null),
    message: cleanMultiline(10, 2000),
  })
  .strict();

export const updateEnquirySchema = z
  .object({
    status: z.enum(STATUS_VALUES).optional(),
    internalNotes: z
      .string()
      .optional()
      .transform((v) => (v === undefined ? undefined : sanitizeMultilineText(v)))
      .refine((v) => v === undefined || v.length <= 2000, {
        message: 'Internal notes must be at most 2000 characters.',
      }),
  })
  .strict();

export const createQuoteSchema = z
  .object({
    fullName: cleanString(2, 100),
    organization: optionalCleanString(120),
    email: z.string().trim().email('Please provide a valid email address.').max(120),
    phone: z
      .string()
      .transform((v) => sanitizePhone(v))
      .refine((v) => v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15, {
        message: 'Please enter a valid phone number (7–15 digits).',
      }),
    itemRequested: cleanString(2, 140),
    quantity: z
      .union([z.number().positive('Quantity must be greater than zero.').max(1_000_000_000), z.null()])
      .optional()
      .default(null),
    unit: cleanString(1, 40),
    deliveryLocation: cleanString(2, 150),
    preferredTimeframe: optionalCleanString(120),
    additionalRequirements: z
      .string()
      .optional()
      .default('')
      .transform((v) => sanitizeMultilineText(v || ''))
      .refine((v) => v.length <= 2000, {
        message: 'Additional requirements must be at most 2000 characters.',
      }),
  })
  .strict();

export const updateQuoteSchema = z
  .object({
    status: z.enum(STATUS_VALUES).optional(),
    followUpNotes: z
      .string()
      .optional()
      .transform((v) => (v === undefined ? undefined : sanitizeMultilineText(v)))
      .refine((v) => v === undefined || v.length <= 2000, {
        message: 'Follow-up notes must be at most 2000 characters.',
      }),
  })
  .strict();

const highlightItemSchema = z.object({
  title: cleanString(2, 100),
  description: cleanString(5, 300),
});

export const siteContentSchema = z
  .object({
    companyName: cleanString(2, 100).optional(),
    tagline: optionalCleanString(160),
    heroHeadline: optionalCleanString(160),
    heroIntro: optionalCleanString(450),
    shortDescription: optionalCleanString(400),
    aboutIntro: optionalCleanString(500),
    aboutBackground: z
      .string()
      .optional()
      .transform((v) => (v === undefined ? undefined : sanitizeMultilineText(v)))
      .refine((v) => v === undefined || v.length <= 3000, { message: 'Max 3000 characters.' }),
    mission: optionalCleanString(600),
    vision: optionalCleanString(600),
    businessObjectives: z.array(cleanString(3, 240)).max(10).optional(),
    tradingApproach: z
      .string()
      .optional()
      .transform((v) => (v === undefined ? undefined : sanitizeMultilineText(v)))
      .refine((v) => v === undefined || v.length <= 2000, { message: 'Max 2000 characters.' }),
    whyChooseUs: z.array(highlightItemSchema).max(8).optional(),
    businessHighlights: z.array(highlightItemSchema).max(8).optional(),
    contact: z
      .object({
        phone: optionalCleanString(60),
        email: optionalCleanString(120),
        whatsappNumber: z
          .string()
          .optional()
          .default('')
          .transform((v) => sanitizeWhatsapp(v || ''))
          .refine((v) => v === '' || (v.length >= 7 && v.length <= 15), {
            message: 'WhatsApp number must contain 7–15 digits including country code.',
          }),
        address: optionalCleanString(250),
        businessHours: optionalCleanString(160),
        mapEmbedUrl: z
          .string()
          .optional()
          .default('')
          .refine((v) => v === '' || v.startsWith('https://www.google.com/maps/embed'), {
            message: 'Map embed URL must be a valid https://www.google.com/maps/embed URL.',
          }),
      })
      .optional(),
    socialLinks: z
      .object({
        facebook: optionalCleanString(250),
        instagram: optionalCleanString(250),
        linkedin: optionalCleanString(250),
        x: optionalCleanString(250),
      })
      .optional(),
  })
  .strict();
