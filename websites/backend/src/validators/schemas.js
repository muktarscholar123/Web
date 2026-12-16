import { z } from 'zod';
import {
  sanitizeMultilineText,
  sanitizePhone,
  sanitizeText,
  sanitizeWhatsapp,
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

const optionalPhone = z
  .string()
  .optional()
  .default('')
  .transform((v) => sanitizePhone(v || ''))
  .refine((v) => v === '' || (v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15), {
    message: 'Phone number must contain between 7 and 15 digits.',
  });

const optionalWhatsapp = z
  .string()
  .optional()
  .default('')
  .transform((v) => sanitizeWhatsapp(v || ''))
  .refine((v) => v === '' || (v.length >= 7 && v.length <= 15), {
    message: 'WhatsApp number must contain between 7 and 15 digits (include country code).',
  });

export const initProfileSchema = z
  .object({
    displayName: cleanString(2, 80),
    businessName: optionalCleanString(100),
    phone: optionalPhone,
    whatsappNumber: optionalWhatsapp,
    location: optionalCleanString(100),
  })
  .strict();

export const updateProfileSchema = z
  .object({
    displayName: cleanString(2, 80).optional(),
    businessName: optionalCleanString(100).optional(),
    phone: optionalPhone.optional(),
    whatsappNumber: optionalWhatsapp.optional(),
    location: optionalCleanString(100).optional(),
    bio: z
      .string()
      .optional()
      .transform((v) => (v === undefined ? undefined : sanitizeMultilineText(v)))
      .refine((v) => v === undefined || v.length <= 500, {
        message: 'Bio must be at most 500 characters.',
      }),
    photoURL: z.string().nullable().optional(),
  })
  .strict();

const imageItemSchema = z.object({
  url: z.string().url('Image URL must be a valid URL.'),
  path: z.string().min(5, 'Image path is required.').max(300),
  alt: z.string().max(140).optional().default('Agricultural listing image'),
});

const listingBaseObject = z.object({
  listingType: z.enum(['product', 'service']),
  title: cleanString(5, 120),
  description: z
    .string()
    .transform((v) => sanitizeMultilineText(v))
    .refine((v) => v.length >= 20, { message: 'Description must be at least 20 characters.' })
    .refine((v) => v.length <= 3000, { message: 'Description must be at most 3000 characters.' }),
  categoryId: cleanString(2, 64),
  priceType: z.enum(['fixed', 'per_unit', 'negotiable']),
  price: z.union([z.number().nonnegative().max(1_000_000_000), z.null()]).optional().default(null),
  currency: z.enum(['NGN', 'USD']).optional().default('NGN'),
  unit: cleanString(1, 40),
  quantityAvailable: z
    .union([z.number().positive().max(1_000_000_000), z.null()])
    .optional()
    .default(null),
  location: z.object({
    state: cleanString(2, 60),
    city: cleanString(2, 60),
  }),
  images: z.array(imageItemSchema).max(6, 'At most 6 images are allowed per listing.').optional().default([]),
});

export const createListingSchema = listingBaseObject.strict().superRefine((data, ctx) => {
  if (data.priceType !== 'negotiable' && (data.price === null || data.price <= 0)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['price'],
      message: 'Price must be greater than zero unless price type is negotiable.',
    });
  }
});

export const updateListingSchema = listingBaseObject.partial().strict().superRefine((data, ctx) => {
  if (
    data.priceType &&
    data.priceType !== 'negotiable' &&
    data.price !== undefined &&
    (data.price === null || data.price <= 0)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['price'],
      message: 'Price must be greater than zero unless price type is negotiable.',
    });
  }
});

export const listingStatusSchema = z
  .object({
    status: z.enum(['active', 'inactive']),
  })
  .strict();

export const listingQuerySchema = z.object({
  type: z.enum(['all', 'product', 'service']).optional().default('all'),
  categoryId: z.string().max(64).optional().default(''),
  q: z
    .string()
    .max(100)
    .optional()
    .default('')
    .transform((v) => sanitizeText(v)),
  state: z
    .string()
    .max(60)
    .optional()
    .default('')
    .transform((v) => sanitizeText(v)),
  sort: z.enum(['newest', 'price_asc', 'price_desc']).optional().default('newest'),
  limit: z.coerce.number().int().min(1).max(50).optional().default(24),
});

export const createEnquirySchema = z
  .object({
    listingId: cleanString(3, 128),
    buyerName: cleanString(2, 80),
    buyerEmail: z
      .string()
      .trim()
      .email('Please provide a valid email address.')
      .max(120),
    buyerPhone: z
      .string()
      .transform((v) => sanitizePhone(v))
      .refine((v) => v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15, {
        message: 'Please provide a valid phone number (7–15 digits).',
      }),
    quantityRequested: z
      .union([z.number().positive().max(1_000_000_000), z.null()])
      .optional()
      .default(null),
    unit: optionalCleanString(40),
    message: z
      .string()
      .transform((v) => sanitizeMultilineText(v))
      .refine((v) => v.length >= 10, { message: 'Message must be at least 10 characters.' })
      .refine((v) => v.length <= 1500, { message: 'Message must be at most 1500 characters.' }),
  })
  .strict();

export const enquiryStatusSchema = z
  .object({
    status: z.enum(['read', 'replied', 'closed']),
  })
  .strict();

export const createReportSchema = z
  .object({
    listingId: cleanString(3, 128),
    reason: z.enum(['fraud', 'prohibited_item', 'misleading', 'spam', 'inappropriate', 'other']),
    details: z
      .string()
      .transform((v) => sanitizeMultilineText(v))
      .refine((v) => v.length >= 10, { message: 'Please provide at least 10 characters explaining the report.' })
      .refine((v) => v.length <= 1000, { message: 'Report details must be at most 1000 characters.' }),
  })
  .strict();

export const moderateListingSchema = z
  .object({
    status: z.enum(['active', 'suspended', 'removed']),
    reason: cleanString(5, 500),
  })
  .strict();

export const reviewReportSchema = z
  .object({
    status: z.enum(['under_review', 'resolved', 'dismissed']),
    resolutionNote: cleanString(5, 500),
  })
  .strict();

export const userStatusSchema = z
  .object({
    accountStatus: z.enum(['active', 'suspended']),
    reason: cleanString(5, 500),
  })
  .strict();

export const categorySchema = z
  .object({
    id: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/, 'Category slug may contain only lowercase letters, numbers, and hyphens.')
      .min(2)
      .max(64),
    name: cleanString(2, 80),
    type: z.enum(['product', 'service', 'both']),
    description: cleanString(5, 300),
    icon: cleanString(2, 40).optional().default('sprout'),
    isActive: z.boolean().optional().default(true),
    sortOrder: z.number().int().min(0).max(999).optional().default(10),
  })
  .strict();

export const updateCategorySchema = categorySchema.omit({ id: true }).partial().strict();
