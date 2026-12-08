// Shopify Storefront API client. Maps Shopify products and collections to the shape the
// components already use (prices as integer cents, sizes/colors/sizePricing, etc.).
//
// Config (see .env.example): VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN.
// The Storefront token is the PUBLIC one: it is designed to be shipped to browsers.

const DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2026-10';

const ENDPOINT = `https://${DOMAIN}/api/${API_VERSION}/graphql.json`;

export async function storefront(query, variables = {}) {
  if (!DOMAIN || !TOKEN) {
    throw new Error('Shopify is not configured: set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN');
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join('; '));
  return json.data;
}

// Image URLs live in `custom.image_url` metafields while the store is on a trial (Shopify blocks
// media uploads on trials). Real uploaded images (featuredImage / variant image) take precedence.
//
// `custom.photos` (JSON) lists the photos served from this site's /public folder, per colour:
//   { "Ivory White": ["/products/bed-001/white.webp", …], "*": [photos shown for every colour] }
const PRODUCT_FIELDS = `
  id handle title description tags
  featuredImage { url altText }
  imageUrl: metafield(namespace: "custom", key: "image_url") { value }
  photos: metafield(namespace: "custom", key: "photos") { value }
  rating: metafield(namespace: "custom", key: "rating") { value }
  reviewCount: metafield(namespace: "custom", key: "review_count") { value }
  options { name optionValues { name } }
  collections(first: 20) { nodes { handle title } }
  variants(first: 100) {
    nodes {
      id availableForSale
      price { amount }
      compareAtPrice { amount }
      selectedOptions { name value }
      image { url }
      imageUrl: metafield(namespace: "custom", key: "image_url") { value }
      colorHex: metafield(namespace: "custom", key: "color_hex") { value }
    }
  }
`;

const CATEGORY_NAMES = ['Living Room', 'Dining Room', 'Bedroom', 'Office Furniture', 'Storage', 'Home Office'];
const SIZE_OPTION = 'Size';
const COLOR_OPTION = 'Color';

const toCents = (money) => (money?.amount != null ? Math.round(parseFloat(money.amount) * 100) : null);
const numericId = (gid) => Number(String(gid).split('/').pop());
const productGid = (id) => (String(id).startsWith('gid://') ? id : `gid://shopify/Product/${id}`);

// Parses custom.photos, keeping only site paths ("/…") and https URLs.
function parsePhotos(value) {
  try {
    const raw = JSON.parse(value || '{}');
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const ok = (u) =>
      typeof u === 'string' && ((u.startsWith('/') && !u.startsWith('//')) || u.startsWith('https://'));
    return Object.fromEntries(
      Object.entries(raw).map(([k, list]) => [k, Array.isArray(list) ? list.filter(ok) : []]),
    );
  } catch {
    return {};
  }
}

const unique = (list) => [...new Set(list.filter(Boolean))];

function mapProduct(p) {
  const photos = parsePhotos(p.photos?.value);
  const sharedPhotos = photos['*'] ?? [];
  const variants = (p.variants?.nodes ?? []).map((v) => {
    const opt = Object.fromEntries(v.selectedOptions.map((o) => [o.name, o.value]));
    return {
      id: v.id,
      size: opt[SIZE_OPTION] ?? null,
      color: opt[COLOR_OPTION] ?? null,
      price: toCents(v.price),
      originalPrice: toCents(v.compareAtPrice),
      available: v.availableForSale,
      image: v.image?.url || v.imageUrl?.value || photos[opt[COLOR_OPTION]]?.[0] || null,
      hex: v.colorHex?.value || null,
    };
  });

  const optionValues = (name) => p.options.find((o) => o.name === name)?.optionValues.map((v) => v.name) ?? [];
  const sizes = optionValues(SIZE_OPTION);
  const colors = optionValues(COLOR_OPTION).map((name) => {
    const v = variants.find((x) => x.color === name);
    return {
      name,
      hex: v?.hex || '#cccccc',
      image: v?.image || null,
      images: unique([v?.image, ...(photos[name] ?? []), ...sharedPhotos]),
    };
  });

  const sizePricing = Object.fromEntries(
    sizes.map((size) => {
      const v = variants.find((x) => x.size === size);
      return [size, { price: v?.price, originalPrice: v?.originalPrice ?? null }];
    }),
  );

  const first = variants[0];
  const collectionNodes = p.collections?.nodes ?? [];
  const collectionTitles = new Set(collectionNodes.map((c) => c.title));
  const image = p.featuredImage?.url || p.imageUrl?.value || colors[0]?.image || sharedPhotos[0] || '';

  return {
    id: numericId(p.id),
    shopifyId: p.id,
    slug: p.handle,
    name: p.title,
    description: p.description,
    price: first?.price ?? 0,
    originalPrice: first?.originalPrice ?? undefined,
    image,
    images: unique([image, ...Object.values(photos).flat()]),
    rating: p.rating?.value != null ? Number(p.rating.value) : undefined,
    reviews: p.reviewCount?.value != null ? Number(p.reviewCount.value) : undefined,
    // Badge ("New", "Sale", …) is any tag that isn't a collection name.
    badge: p.tags.find((t) => !collectionTitles.has(t)),
    colors: colors.map((c) => ({ ...c, image: c.image || image })),
    sizes,
    sizePricing,
    collections: collectionNodes.map((c) => c.handle),
    category: collectionNodes.map((c) => c.title).find((t) => CATEGORY_NAMES.includes(t)),
    variants,
  };
}

export async function getProducts(params = {}) {
  const query = params.search ? `title:*${params.search.replace(/[^\w\s-]/g, '')}*` : null;
  const all = [];
  let after = null;
  do {
    const data = await storefront(
      `query Products($after: String, $query: String) {
        products(first: 100, after: $after, query: $query, sortKey: CREATED_AT, reverse: true) {
          nodes { ${PRODUCT_FIELDS} }
          pageInfo { hasNextPage endCursor }
        }
      }`,
      { after, query },
    );
    all.push(...data.products.nodes.map(mapProduct));
    after = data.products.pageInfo.hasNextPage ? data.products.pageInfo.endCursor : null;
  } while (after && (!params.limit || all.length < params.limit));

  return all
    .filter((p) => !params.collection || p.collections.includes(params.collection))
    .filter((p) => !params.minPrice || p.price >= params.minPrice)
    .filter((p) => !params.maxPrice || p.price <= params.maxPrice)
    .slice(0, params.limit || undefined);
}

export async function getCollections() {
  const data = await storefront(`{
    collections(first: 100) {
      nodes {
        id handle title description
        image { url }
        products(first: 250) { nodes { id } }
      }
    }
  }`);
  return data.collections.nodes
    .filter((c) => c.handle !== 'frontpage') // Shopify's built-in "Home page" collection
    .map((c) => ({
      id: numericId(c.id),
      slug: c.handle,
      name: c.title,
      description: c.description,
      image: c.image?.url || '',
      count: c.products.nodes.length,
    }));
}

export async function getProductById(id) {
  const data = await storefront(`query($id: ID!) { product(id: $id) { ${PRODUCT_FIELDS} } }`, { id: productGid(id) });
  return data.product ? mapProduct(data.product) : null;
}

export async function getProductBySlug(slug) {
  const data = await storefront(`query($handle: String!) { product(handle: $handle) { ${PRODUCT_FIELDS} } }`, {
    handle: slug,
  });
  return data.product ? mapProduct(data.product) : null;
}

// Picks the Shopify variant for a cart item from its selected size/colour.
export function findVariant(item) {
  const variants = item.variants ?? [];
  return (
    variants.find(
      (v) =>
        (!item.selectedSize || v.size === item.selectedSize) && (!item.selectedColor || v.color === item.selectedColor),
    ) ||
    variants.find((v) => v.available) ||
    variants[0] ||
    null
  );
}

// Creates a Shopify cart from the local cart and returns the hosted checkout URL. Shopify
// recalculates prices, VAT and shipping itself, so the client never decides what is charged.
export async function createCheckout(items) {
  const lines = items.map((item) => {
    const variant = findVariant(item);
    if (!variant) throw new Error(`"${item.name}" is no longer available`);
    return { merchandiseId: variant.id, quantity: item.quantity };
  });
  const data = await storefront(
    `mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { checkoutUrl }
        userErrors { field message }
      }
    }`,
    { input: { lines, buyerIdentity: { countryCode: 'ZA' } } },
  );
  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length) throw new Error(userErrors.map((e) => e.message).join('; '));
  return cart.checkoutUrl;
}
