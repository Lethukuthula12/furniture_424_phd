import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function titleCaseFromSlug(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

async function ensureCollection(slug: string, name?: string, image?: string, description?: string) {
  const payload = {
    slug,
    name: name || titleCaseFromSlug(slug),
    description: description || 'Curated collection',
    image:
      image ||
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1170&auto=format&fit=crop',
  };
  return prisma.collection.upsert({ where: { slug }, update: payload, create: payload });
}

async function importProductsFromFrontend() {
  // Seed some base collections first
  const baseCollections = [
    { slug: 'modern-minimalist', name: 'Modern Minimalist', description: 'Clean lines and neutral tones', image: 'https://images.unsplash.com/photo-1652190455129-6d97f8d7a75b?q=80&w=1170&auto=format&fit=crop' },
    { slug: 'scandinavian-style', name: 'Scandinavian Style', description: 'Light woods and cozy textures', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1170&auto=format&fit=crop' },
    { slug: 'classic-elegance', name: 'Classic Elegance', description: 'Timeless design for any home', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1170&auto=format&fit=crop' },
    { slug: 'living-room', name: 'Living Room', description: 'Sofas, tables, and lounge chairs', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1170&auto=format&fit=crop' },
    { slug: 'bedroom', name: 'Bedroom', description: 'Beds, wardrobes, and more', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1170&auto=format&fit=crop' },
    { slug: 'home-office', name: 'Home Office', description: 'Desks and chairs for productivity', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1170&auto=format&fit=crop' },
  ];
  for (const c of baseCollections) {
    await ensureCollection(c.slug, c.name, c.image, c.description);
  }

  // Product catalog - ADD YOUR NEW PRODUCTS HERE
  // All prices are in CENTS (R8,999.00 = 899900).
  const products: any[] = [
    {
      id: 1,
      name: 'Modern Velvet Sofa',
      price: 899900,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      description: 'Luxurious velvet sofa with modern design',
      reviews: 24,
      rating: 4.5,
      colors: [
        { name: 'Navy Blue', value: '#1e3a8a', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
        { name: 'Charcoal Grey', value: '#374151', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2058&q=80' },
        { name: 'Emerald Green', value: '#059669', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
      ],
      sizes: ['2-Seater', '3-Seater', 'L-Shape'],
      collections: ['modern-minimalist', 'living-room'],
      sizePricing: {
        '2-Seater': { price: 899900 },
        '3-Seater': { price: 1099900 },
        'L-Shape': { price: 1399900 }
      }
    },
    {
      id: 2,
      name: 'Oak Dining Table',
      price: 1299900,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80',
      description: 'Solid oak dining table for family gatherings',
      reviews: 18,
      rating: 4.0,
      sizes: ['4-Seater', '6-Seater', '8-Seater'],
      collections: ['scandinavian-style', 'dining'],
      sizePricing: {
        '4-Seater': { price: 1299900 },
        '6-Seater': { price: 1599900 },
        '8-Seater': { price: 1999900 }
      }
    },
    // ADD YOUR NEW PRODUCTS HERE - copy the format above
    {
      id: 200,
      name: 'Premium Leather Recliner',
      price: 3599900,
      image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Ultimate comfort luxury recliner with premium leather upholstery',
      reviews: 15,
      rating: 4.9,
      badge: 'New',
      colors: [
        { name: 'Rich Brown', value: '#8B4513', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { name: 'Black Leather', value: '#000000', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
      ],
      collections: ['classic-elegance', 'living-room']
    }
  ];

  // Precompute images for collections from products that reference them
  const firstImageByCollection = new Map<string, string>();
  for (const p of products) {
    if (Array.isArray(p.collections)) {
      for (const c of p.collections) {
        if (!firstImageByCollection.has(c) && p.image) firstImageByCollection.set(c, p.image);
      }
    }
  }

  // Ensure all referenced collections exist
  const uniqueCollections = new Set<string>();
  for (const p of products) {
    if (Array.isArray(p.collections)) p.collections.forEach((c: string) => uniqueCollections.add(c));
  }
  for (const slug of uniqueCollections) {
    await ensureCollection(slug, titleCaseFromSlug(slug), firstImageByCollection.get(slug));
  }

  // Upsert products and their relations
  for (const p of products) {
    const legacyId: number | null = typeof p.id === 'number' ? p.id : null;
    const slug = slugify(p.name || String(p.id));

    // Upsert product base
    const product = await prisma.product.upsert({
      where: legacyId != null ? { legacyId } : { slug },
      update: {
        slug,
        name: p.name ?? 'Unnamed',
        description: p.description ?? '',
        price: typeof p.price === 'number' ? p.price : 0,
        image: p.image ?? '',
        rating: typeof p.rating === 'number' ? p.rating : null,
        reviews: typeof p.reviews === 'number' ? p.reviews : null,
        badge: p.badge ?? null,
        originalPrice: typeof p.originalPrice === 'number' ? p.originalPrice : null,
      },
      create: {
        legacyId: legacyId ?? undefined,
        slug,
        name: p.name ?? 'Unnamed',
        description: p.description ?? '',
        price: typeof p.price === 'number' ? p.price : 0,
        image: p.image ?? '',
        rating: typeof p.rating === 'number' ? p.rating : null,
        reviews: typeof p.reviews === 'number' ? p.reviews : null,
        badge: p.badge ?? undefined,
        originalPrice: typeof p.originalPrice === 'number' ? p.originalPrice : undefined,
      },
    });

    // Reset variants/colors for idempotency
    await prisma.variant.deleteMany({ where: { productId: product.id } });
    await prisma.color.deleteMany({ where: { productId: product.id } });

    // Variants (sizes)
    const variantRows: { productId: number; name: string; price: number }[] = [];
    if (p.sizePricing && typeof p.sizePricing === 'object') {
      for (const [name, cfg] of Object.entries<any>(p.sizePricing)) {
        variantRows.push({ productId: product.id, name, price: typeof cfg?.price === 'number' ? cfg.price : p.price || 0 });
      }
    } else if (Array.isArray(p.sizes)) {
      for (const name of p.sizes) {
        variantRows.push({ productId: product.id, name, price: p.price || 0 });
      }
    }
    if (variantRows.length) {
      await prisma.variant.createMany({ data: variantRows });
    }

    // Colors
    const colorRows: { productId: number; name: string; hex: string; image: string }[] = [];
    if (Array.isArray(p.colors)) {
      for (const c of p.colors) {
        colorRows.push({
          productId: product.id,
          name: c.name || 'Color',
          hex: c.value || c.hex || '#000000',
          image: c.image || p.image || '',
        });
      }
    }
    if (colorRows.length) {
      await prisma.color.createMany({ data: colorRows });
    }

    // Collection links
    if (Array.isArray(p.collections)) {
      for (const cslug of p.collections) {
        const col = await prisma.collection.findUnique({ where: { slug: cslug } });
        if (!col) continue;
        await prisma.productCollection.upsert({
          where: { productId_collectionId: { productId: product.id, collectionId: col.id } },
          update: {},
          create: { productId: product.id, collectionId: col.id },
        });
      }
    }
  }
}

async function main() {
  await importProductsFromFrontend();
  console.log('Seed complete: imported products and collections from frontend data');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
