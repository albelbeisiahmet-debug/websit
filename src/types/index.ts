import type { Locale } from "@/lib/constants";

export type { Locale };

export interface LocalizedField {
  en: string;
  tr: string;
  ar: string;
}

export interface LocalizedArrayField {
  en: string[];
  tr: string[];
  ar: string[];
}

export interface Service {
  id: string;
  slug: string;
  icon?: string;
  order: number;
  featured: boolean;
  title: LocalizedField;
  description: LocalizedField;
  features?: LocalizedArrayField;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  slug: string;
  serviceId?: string;
  status: "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "FEATURED";
  featured: boolean;
  order: number;
  title: LocalizedField;
  description: LocalizedField;
  coverImage?: string;
  images: string[];
  tags: string[];
  url?: string;
  client?: string;
  year?: number;
  service?: Service;
  createdAt: Date;
  updatedAt: Date;
}

export interface CaseStudy {
  id: string;
  projectId: string;
  title: LocalizedField;
  challenge: LocalizedField;
  solution: LocalizedField;
  results: LocalizedField;
  metrics?: Array<{ label: LocalizedField; value: string }>;
  images: string[];
  project: Project;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  slug: string;
  authorId?: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  title: LocalizedField;
  excerpt: LocalizedField;
  content: LocalizedField;
  coverImage?: string;
  tags: string[];
  readTime?: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface FAQ {
  id: string;
  category: string;
  order: number;
  question: LocalizedField;
  answer: LocalizedField;
}

export interface Testimonial {
  id: string;
  name: string;
  company?: string;
  role?: string;
  avatar?: string;
  rating: number;
  featured: boolean;
  content: LocalizedField;
}

export interface BookingSlot {
  date: string;
  time: string;
  available: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceId?: string;
  date: string;
  timeSlot: string;
  message?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
