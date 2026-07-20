import { z } from "zod";

// ─── Primitives ──────────────────────────────
const email = z.string().email("Invalid email address").toLowerCase().trim();
const phone = z.string().regex(/^\+?[\d\s\-().]{7,20}$/, "Invalid phone number").optional();
const name = z.string().min(2, "Name must be at least 2 characters").max(100).trim();
const url = z.string().url("Invalid URL").optional().nullable();
const slug = z
  .string()
  .min(1)
  .max(200)
  .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens");

const localized = z.record(z.string().max(20), z.string()).default({});
const localizedRequired = z.object({
  en: z.string().min(1, "English content is required"),
  tr: z.string().default(""),
  ar: z.string().default(""),
});

// ─── Contact Form ─────────────────────────────
export const ContactSchema = z.object({
  name: name,
  email: email,
  phone: phone,
  subject: z.string().max(200).trim().optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long")
    .trim(),
});

export type ContactInput = z.infer<typeof ContactSchema>;

// ─── Booking Form ─────────────────────────────
export const BookingSchema = z.object({
  name: name,
  email: email,
  phone: phone,
  company: z.string().max(200).trim().optional(),
  serviceId: z.string().cuid().optional().nullable(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
    .refine((d) => {
      const date = new Date(d);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date >= today;
    }, "Date must be today or in the future"),
  timeSlot: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Time slot must be HH:MM"),
  message: z.string().max(2000).trim().optional(),
});

export type BookingInput = z.infer<typeof BookingSchema>;

// ─── Newsletter ───────────────────────────────
export const NewsletterSubscribeSchema = z.object({
  email: email,
  name: z.string().max(100).trim().optional(),
  source: z.string().max(50).optional(),
});

export type NewsletterSubscribeInput = z.infer<typeof NewsletterSubscribeSchema>;

export const NewsletterUnsubscribeSchema = z.object({
  email: email,
  token: z.string().optional(),
});

// ─── Service (Admin) ──────────────────────────
export const ServiceSchema = z.object({
  title: localizedRequired,
  slug: slug,
  description: localized,
  excerpt: localized.optional(),
  icon: z.string().max(50).trim().optional().nullable(),
  features: z.any().optional().nullable(),
  order: z.number().int().min(0).default(0),
  active: z.boolean().default(true),
  featured: z.boolean().default(false),
});

export const ServiceUpdateSchema = ServiceSchema.partial().omit({ slug: true });

// ─── Project (Admin) ──────────────────────────
export const ProjectSchema = z.object({
  title: localizedRequired,
  slug: slug,
  description: localized,
  excerpt: localized.optional(),
  status: z.enum(["DRAFT", "IN_PROGRESS", "COMPLETED", "FEATURED"]).default("DRAFT"),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(0),
  serviceId: z.string().cuid().optional().nullable(),
  coverImage: url,
  images: z.array(z.string().url()).default([]),
  tags: z.array(z.string().max(50)).max(20).default([]),
  url: url,
  client: z.string().max(200).trim().optional().nullable(),
  year: z.number().int().min(2000).max(2099).optional().nullable(),
});

export const ProjectUpdateSchema = ProjectSchema.partial().omit({ slug: true });

// ─── Blog Post (Admin) ────────────────────────
export const BlogPostSchema = z.object({
  title: localizedRequired,
  slug: slug,
  excerpt: localized,
  content: localized,
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  featured: z.boolean().default(false),
  coverImage: url,
  tags: z.array(z.string().max(50)).max(20).default([]),
  readTime: z.number().int().min(1).max(120).optional().nullable(),
  authorName: z.string().max(100).trim().optional().nullable(),
  authorImage: url,
  publishedAt: z.string().datetime().optional().nullable(),
});

export const BlogPostUpdateSchema = BlogPostSchema.partial().omit({ slug: true });

// ─── FAQ (Admin) ──────────────────────────────
export const FAQSchema = z.object({
  question: localizedRequired,
  answer: localizedRequired,
  category: z.string().max(50).default("general"),
  order: z.number().int().min(0).default(0),
  active: z.boolean().default(true),
});

// ─── Testimonial (Admin) ──────────────────────
export const TestimonialSchema = z.object({
  name: name,
  company: z.string().max(200).trim().optional().nullable(),
  role: z.string().max(200).trim().optional().nullable(),
  avatar: url,
  rating: z.number().int().min(1).max(5).default(5),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(0),
  content: localizedRequired,
});

// ─── Case Study (Admin) ───────────────────────
export const CaseStudySchema = z.object({
  projectId: z.string().cuid(),
  title: localized,
  challenge: localized,
  solution: localized,
  results: localized,
  metrics: z.array(z.any()).optional().nullable(),
  images: z.array(z.string().url()).default([]),
});

// ─── Booking Status Update (Admin) ────────────
export const BookingStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"]),
  notes: z.string().max(2000).optional(),
});

// ─── Message Status Update (Admin) ────────────
export const MessageStatusSchema = z.object({
  status: z.enum(["UNREAD", "READ", "REPLIED", "ARCHIVED"]),
  replyNote: z.string().max(2000).optional(),
});

// ─── Settings (Admin) ─────────────────────────
export const SettingsSchema = z.object({
  settings: z.array(
    z.object({
      key: z.string().min(1).max(100),
      value: z.unknown(),
    })
  ),
});

// ─── Media (Admin) ────────────────────────────
export const MediaSchema = z.object({
  url: z.string().url(),
  publicId: z.string().min(1).max(500),
  type: z.string().max(50).default("image"),
  width: z.number().int().positive().optional().nullable(),
  height: z.number().int().positive().optional().nullable(),
  size: z.number().int().positive().optional().nullable(),
  alt: z.string().max(500).optional().nullable(),
  folder: z.string().max(200).optional().nullable(),
  format: z.string().max(20).optional().nullable(),
});

// ─── Lead (Admin) ─────────────────────────────
export const LeadSchema = z.object({
  name: name,
  email: email,
  phone: phone,
  company: z.string().max(200).optional().nullable(),
  source: z.string().max(50).optional().nullable(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"]).default("NEW"),
  notes: z.string().max(5000).optional().nullable(),
  value: z.number().positive().optional().nullable(),
  messageId: z.string().cuid().optional().nullable(),
  bookingId: z.string().cuid().optional().nullable(),
});

// ─── Pagination ───────────────────────────────
export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().max(200).optional(),
  sort: z.string().max(50).optional(),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationInput = z.infer<typeof PaginationSchema>;
