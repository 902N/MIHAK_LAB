export interface EditorialImage {
  src: string;
  alt: string;
}

export interface Entry {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: EditorialImage;
  gallery?: EditorialImage[];
  highlights: string[];
  featured?: boolean;
}

export interface Site {
  name: string;
  englishName: string;
  notice: string;
  hero: { title: string; summary: string; image: EditorialImage; button?: string } | null;
  story: { summary: string; image: EditorialImage; button?: string } | null;
  products: { summary: string; button?: string } | null;
  lab: { summary: string; image: EditorialImage; button?: string } | null;
  homeContact: { summary: string; button?: string } | null;
  contact: {
    summary: string; address: string; phone: string; email: string; hours: string;
    social: { label: string; href: string }[]; privacy?: string;
  };
  storySections: { id: string; title: string; summary: string; image: EditorialImage }[];
  logo?: EditorialImage;
  favicon?: string;
  representative?: string;
  registration?: string;
  seoTitle?: string;
  seoDescription?: string;
  shareImage?: string;
  primary?: string;
  secondary?: string;
  accent?: string;
}
