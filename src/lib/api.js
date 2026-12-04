// Simple API client and mappers from backend data to existing frontend shape

// Same-origin in dev (Vite proxies /api). In production set VITE_API_BASE to the API origin if it
// is served from a different domain, e.g. https://api.studio424.co.za
const API_BASE = (import.meta.env.VITE_API_BASE || '') + '/api/v1';

export async function fetchJSON(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

import { slugify } from './slug';

function mapProduct(p) {
  // Build sizes and sizePricing from variants
  const sizes = Array.isArray(p.variants) ? p.variants.map(v => v.name) : [];
  const sizePricing = Array.isArray(p.variants)
    ? p.variants.reduce((acc, v) => {
        acc[v.name] = { price: v.price };
        return acc;
      }, {})
    : {};

  const collections = Array.isArray(p.collections)
    ? p.collections.map(pc => pc.collection?.slug).filter(Boolean)
    : [];

  // Best-effort category from well-known collection names
  const knownCats = ['Living Room', 'Dining Room', 'Bedroom', 'Office Furniture', 'Storage', 'Home Office'];
  const collectionNames = Array.isArray(p.collections)
    ? p.collections.map(pc => pc.collection?.name).filter(Boolean)
    : [];
  const category = collectionNames.find(n => knownCats.includes(n)) || undefined;

  return {
    id: p.id,
    legacyId: p.legacyId ?? undefined,
  slug: slugify(p.name),
    name: p.name,
    description: p.description,
    price: p.price,
    image: p.image,
    rating: p.rating ?? undefined,
    reviews: p.reviews ?? undefined,
    badge: p.badge ?? undefined,
    originalPrice: p.originalPrice ?? undefined,
    colors: Array.isArray(p.colors)
      ? p.colors.map(c => ({ name: c.name, hex: c.hex, image: c.image }))
      : [],
    sizes,
    sizePricing,
    collections,
    category
  };
}

export async function getProducts(params = {}) {
  const searchParams = new URLSearchParams();
  
  if (params.search) searchParams.set('search', params.search);
  if (params.collection) searchParams.set('collection', params.collection);
  if (params.minPrice) searchParams.set('minPrice', String(params.minPrice));
  if (params.maxPrice) searchParams.set('maxPrice', String(params.maxPrice));
  if (params.limit) searchParams.set('limit', String(params.limit));
  
  const url = `/products${searchParams.toString() ? '?' + searchParams.toString() : ''}`;
  const data = await fetchJSON(url);
  return Array.isArray(data) ? data.map(mapProduct) : [];
}

export async function getCollections() {
  const data = await fetchJSON('/collections');
  return Array.isArray(data)
    ? data.map(c => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description,
        image: c.image,
        count: Array.isArray(c.products) ? c.products.length : 0
      }))
    : [];
}

export async function getProductById(id) {
  const data = await fetchJSON(`/products/${id}`);
  return data ? mapProduct(data) : null;
}

export async function getProductBySlug(slug) {
  const data = await fetchJSON(`/products/slug/${slug}`);
  return data ? mapProduct(data) : null;
}
