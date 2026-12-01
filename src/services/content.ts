import { demoProducts, demoServices, demoSite } from '../data/demo';
import { products } from '../data/products';
import { supabase } from '../lib/supabase';
import type { ContentKind, ContentRow, StoredImage } from '../types/cms';
import type { EditorialImage, Entry, Site } from '../types/content';
import { readContent, resolveImages } from './cms';

export type Collection = 'product' | 'lab-service';

const collections = { product: demoProducts, 'lab-service': demoServices };
const placeholder = { src: '/placeholder.svg', alt: '' };

function safeUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function socials(value = '') {
  return value.split('\n').flatMap((line) => {
    const [label, address] = line.split('|').map((part) => part.trim());
    const href = address && safeUrl(address);
    return label && href ? [{ label, href }] : [];
  });
}

async function published(kind?: ContentKind) {
  return readContent(kind, false, true);
}

export async function imageResolver(rows: ContentRow[]) {
  const images = rows.flatMap(({ data }) => [...(data.image ? [data.image] : []), ...(data.gallery ?? [])]);
  const urls = await resolveImages(images);
  return (image?: StoredImage): EditorialImage =>
    image && urls[image.path] ? { src: urls[image.path], alt: image.alt } : placeholder;
}

export const content = {
  async site(): Promise<Site> {
    if (!supabase) return demoSite;
    const rows = await published();
    const sections = rows.filter(({ kind }) => kind !== 'product' && kind !== 'service');
    const resolve = await imageResolver(sections);
    const get = (kind: ContentKind) => sections.find((row) => row.kind === kind && row.id === 'main')?.data;
    const settings = get('settings');
    const hero = get('hero');
    const story = get('home-story');
    const products = get('home-product');
    const lab = get('home-lab');
    const homeContact = get('home-contact');
    const contact = get('contact');
    const block = (data: NonNullable<typeof story>) =>
      ({ summary: data.summary ?? '', image: resolve(data.image), button: data.button });
    return {
      name: settings?.name || '미학연구소', englishName: settings?.englishName || 'MIHAK LAB', notice: '',
      hero: hero ? { ...block(hero), title: hero.title ?? '' } : null,
      story: story ? block(story) : null,
      products: products ? { summary: products.summary ?? '', button: products.button } : null,
      lab: lab ? block(lab) : null,
      homeContact: homeContact ? { summary: homeContact.summary ?? '', button: homeContact.button } : null,
      contact: {
        summary: contact?.summary ?? '', address: contact?.address ?? '', phone: contact?.phone ?? '',
        email: contact?.email ?? '', hours: contact?.hours ?? '', social: socials(contact?.social),
        privacy: contact?.privacy,
      },
      storySections: sections.filter(({ kind }) => kind === 'story').map(({ id, data }) => ({
        id, title: data.title ?? '', summary: data.description ?? '', image: resolve(data.image),
      })),
      logo: settings?.image ? resolve(settings.image) : undefined,
      favicon: settings?.favicon ? safeUrl(settings.favicon) : undefined,
      shareImage: settings?.shareImage ? safeUrl(settings.shareImage) : undefined,
      representative: settings?.representative, registration: settings?.registration,
      seoTitle: settings?.seoTitle, seoDescription: settings?.seoDescription,
      primary: settings?.primary, secondary: settings?.secondary, accent: settings?.accent,
    };
  },

  async list(collection: Collection, id?: string): Promise<Entry[]> {
    if (collection === 'product') {
      if (!id) return products;
      const product = products.find((entry) => entry.id === id);
      if (product) return [product];
    }
    if (!supabase) return collections[collection].filter((entry) => !id || entry.id === id);
    const kind = collection === 'product' ? 'product' : 'service';
    const [rows, categories] = await Promise.all([
      readContent(kind, false, true, id),
      collection === 'product' ? published('category') : [],
    ]);
    const resolve = await imageResolver(rows);
    const categoryNames = new Map(categories.map(({ id, data }) => [id, data.title]));
    return rows.map(({ id, data }) => ({
      id, title: data.title ?? '', category: kind === 'product' ? categoryNames.get(data.category ?? '') ?? '' : data.category ?? '',
      summary: data.summary ?? '', description: data.description ?? '', featured: data.featured,
      image: resolve(data.image), gallery: data.gallery?.map(resolve), highlights: data.highlights?.split('\n').filter(Boolean) ?? [],
    }));
  },

  async entry(collection: Collection, id: string) {
    return (await this.list(collection, id))[0] ?? null;
  },
};
