import { z } from 'zod';

export const contentKinds = [
  'settings', 'hero', 'home-story', 'home-product', 'home-lab', 'home-contact',
  'story', 'category', 'product', 'service', 'contact',
] as const;

export type ContentKind = typeof contentKinds[number];

const image = z.object({
  path: z.string().min(1),
  alt: z.string(),
});

export const contentData = z.object({
  title: z.string().optional(),
  summary: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  highlights: z.string().optional(),
  image: image.optional(),
  gallery: z.array(image).optional(),
  featured: z.boolean().optional(),
  button: z.string().optional(),
  name: z.string().optional(),
  englishName: z.string().optional(),
  favicon: z.string().optional(),
  representative: z.string().optional(),
  registration: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  shareImage: z.string().optional(),
  primary: z.string().regex(/^#[\da-fA-F]{6}$/).or(z.literal('')).optional(),
  secondary: z.string().regex(/^#[\da-fA-F]{6}$/).or(z.literal('')).optional(),
  accent: z.string().regex(/^#[\da-fA-F]{6}$/).or(z.literal('')).optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  hours: z.string().optional(),
  social: z.string().optional(),
  privacy: z.string().optional(),
});

export type ContentData = z.infer<typeof contentData>;
export type StoredImage = z.infer<typeof image>;

export interface ContentRow {
  kind: ContentKind;
  id: string;
  data: ContentData;
  sort_order: number;
  is_published: boolean;
}

export const inquiryStatuses = { new: '미확인', read: '확인', closed: '처리 완료' } as const;
export type InquiryStatus = keyof typeof inquiryStatuses;

export interface Inquiry {
  id: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  type: string;
  subject: string;
  message: string;
  consent_at: string;
  status: InquiryStatus;
  created_at: string;
}
