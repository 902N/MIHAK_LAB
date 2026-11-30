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
