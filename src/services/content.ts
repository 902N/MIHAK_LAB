import { demoProducts, demoServices, demoSite } from '../data/demo';

export type Collection = 'product' | 'lab-service';

const collections = { product: demoProducts, 'lab-service': demoServices };

// Public routes consume this interface. A Supabase adapter can preserve the route data shape.
export const content = {
  async site() {
    return demoSite;
  },
  async list(collection: Collection) {
    return collections[collection];
  },
  async entry(collection: Collection, id: string) {
    return collections[collection].find((item) => item.id === id) ?? null;
  },
};
