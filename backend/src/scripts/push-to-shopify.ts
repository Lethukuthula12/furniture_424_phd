/**
 * Creates the catalogue in a Shopify store through the Admin API, using the Shopify CLI's stored
 * auth (works on trial stores, where CSV import is blocked).
 *
 *   shopify store auth --store <shop>.myshopify.com --scopes read_products,write_products
 *   npx tsx src/scripts/push-to-shopify.ts <shop>.myshopify.com [--dry-run] [--no-media]
 *
 * --no-media: trial stores refuse image uploads ("not supported on trial accounts"), so the image
 *   URLs are stored in metafields instead (product + variant `custom.image_url`) and no media is
 *   uploaded. Colour swatches (`custom.color_hex`) and ratings (`custom.rating`,
 *   `custom.review_count`) are always written as storefront-readable metafields.
 *
 * - Products: one productSet per product. Sizes → option "Size", colours → option "Color".
 *   Prices are stored in cents → sent as rands. Skips handles that already exist (safe to re-run).
 * - Collections: automated collections with the rule "product tag equals <collection name>";
 *   each product is tagged with its collection names. Skips existing handles.
 */
import 'dotenv/config';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PrismaClient } from '@prisma/client';

const store = process.argv[2];
const dryRun = process.argv.includes('--dry-run');
const noMedia = process.argv.includes('--no-media');
if (!store?.endsWith('.myshopify.com')) {
  console.error('Usage: npx tsx src/scripts/push-to-shopify.ts <shop>.myshopify.com [--dry-run]');
  process.exit(1);
}

const prisma = new PrismaClient();
const tmp = mkdtempSync(join(tmpdir(), 'shopify-push-'));

function gql<T = any>(query: string, variables: object = {}, mutation = false): T {
  const q = join(tmp, 'op.graphql');
  const v = join(tmp, 'vars.json');
  writeFileSync(q, query);
  writeFileSync(v, JSON.stringify(variables));
  const o = join(tmp, 'out.json');
  rmSync(o, { force: true });
  const args = ['store', 'execute', '--store', store, '--query-file', q, '--variable-file', v, '--output-file', o, '--no-input'];
  if (mutation) args.push('--allow-mutations');
  execFileSync(process.platform === 'win32' ? 'shopify.cmd' : 'shopify', args, {
    stdio: ['ignore', 'ignore', 'pipe'],
    shell: process.platform === 'win32',
  });
  const parsed = JSON.parse(readFileSync(o, 'utf8'));
  return (parsed.data ?? parsed) as T;
}

const rands = (cents: number) => (cents / 100).toFixed(2);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const skuPart = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 6);
const TYPES = new Set(['Living Room', 'Dining Room', 'Bedroom', 'Office Furniture', 'Storage', 'Home Office']);

const PRODUCT_SET = `mutation productSet($input: ProductSetInput!) {
  productSet(synchronous: true, input: $input) {
    product { id handle variantsCount { count } }
    userErrors { field message code }
  }
}`;

const COLLECTION_CREATE = `mutation collectionCreate($input: CollectionInput!) {
  collectionCreate(input: $input) {
    collection { id handle }
    userErrors { field message }
  }
}`;

async function existingHandles(kind: 'products' | 'collections'): Promise<Set<string>> {
  const handles = new Set<string>();
  let after: string | null = null;
  do {
    const data: any = gql(
      `query($after: String) { ${kind}(first: 250, after: $after) { nodes { handle } pageInfo { hasNextPage endCursor } } }`,
      { after },
    );
    data[kind].nodes.forEach((n: { handle: string }) => handles.add(n.handle));
    after = data[kind].pageInfo.hasNextPage ? data[kind].pageInfo.endCursor : null;
  } while (after);
  return handles;
}

// Storefront-readable metafield definitions the React frontend relies on.
const METAFIELD_DEFS = [
  { ownerType: 'PRODUCT', key: 'image_url', name: 'Image URL', type: 'url' },
  { ownerType: 'PRODUCT', key: 'rating', name: 'Rating', type: 'number_decimal' },
  { ownerType: 'PRODUCT', key: 'review_count', name: 'Review count', type: 'number_integer' },
  { ownerType: 'PRODUCTVARIANT', key: 'image_url', name: 'Image URL', type: 'url' },
  { ownerType: 'PRODUCTVARIANT', key: 'color_hex', name: 'Colour hex', type: 'single_line_text_field' },
];

function ensureMetafieldDefinitions() {
  for (const d of METAFIELD_DEFS) {
    const res: any = gql(
      `mutation($definition: MetafieldDefinitionInput!) {
        metafieldDefinitionCreate(definition: $definition) { createdDefinition { id } userErrors { code message } }
      }`,
      { definition: { ...d, namespace: 'custom', access: { storefront: 'PUBLIC_READ' } } },
      true,
    );
    const errs = res.metafieldDefinitionCreate.userErrors;
    if (errs.length && !errs.every((e: any) => e.code === 'TAKEN')) {
      throw new Error(`metafield ${d.ownerType} custom.${d.key}: ${JSON.stringify(errs)}`);
    }
    console.log(`${errs.length ? 'skip ' : 'ok   '} metafield ${d.ownerType.toLowerCase()} custom.${d.key}`);
  }
}

const mf = (key: string, type: string, value: string | number | null | undefined) =>
  value === null || value === undefined || value === '' ? [] : [{ namespace: 'custom', key, type, value: String(value) }];

async function main() {
  if (!dryRun) ensureMetafieldDefinitions();
  const products = await prisma.product.findMany({
    include: { variants: true, colors: true, collections: { include: { collection: true } } },
    orderBy: { id: 'asc' },
  });
  const collections = await prisma.collection.findMany({ orderBy: { id: 'asc' } });

  const haveProducts = dryRun ? new Set<string>() : await existingHandles('products');
  const haveCollections = dryRun ? new Set<string>() : await existingHandles('collections');

  // ---- Products ----
  let created = 0;
  for (const p of products) {
    const handle = p.slug || slug(p.name);
    if (haveProducts.has(handle)) {
      console.log(`skip  product ${handle} (exists)`);
      continue;
    }
    const collectionNames = p.collections.map((pc) => pc.collection.name);
    const sizes = p.variants.length ? p.variants : [{ name: 'Default Title', price: p.price }];
    const colors = p.colors.length ? p.colors : [null];
    const images = [...new Set([p.image, ...p.colors.map((c) => c.image)].filter(Boolean))];

    const productOptions = [
      { name: p.variants.length ? 'Size' : 'Title', position: 1, values: sizes.map((s) => ({ name: s.name })) },
      ...(p.colors.length ? [{ name: 'Color', position: 2, values: p.colors.map((c) => ({ name: c.name })) }] : []),
    ];

    const variants = sizes.flatMap((s) =>
      colors.map((c) => ({
        optionValues: [
          { optionName: productOptions[0].name, name: s.name },
          ...(c ? [{ optionName: 'Color', name: c.name }] : []),
        ],
        price: rands(s.price),
        compareAtPrice:
          p.originalPrice && s.price === p.price && p.originalPrice > p.price ? rands(p.originalPrice) : null,
        taxable: true,
        inventoryPolicy: 'DENY',
        inventoryItem: {
          sku: ['S424', p.id, skuPart(p.variants.length ? s.name : ''), skuPart(c?.name ?? '')].filter(Boolean).join('-'),
          tracked: false,
          requiresShipping: true,
        },
        ...(c?.image && !noMedia && { file: { originalSource: c.image, alt: `${p.name} – ${c.name}`, contentType: 'IMAGE' } }),
        metafields: [...mf('color_hex', 'single_line_text_field', c?.hex), ...mf('image_url', 'url', c?.image)],
      })),
    );

    const input = {
      title: p.name,
      handle,
      descriptionHtml: `<p>${esc(p.description)}</p>`,
      vendor: 'Studio 424',
      productType: collectionNames.find((n) => TYPES.has(n)) ?? 'Furniture',
      tags: [...collectionNames, ...(p.badge ? [p.badge] : [])],
      status: 'ACTIVE',
      productOptions,
      variants,
      // Every image a variant points at must also be listed in the product's files.
      files: noMedia ? [] : images.map((src) => ({ originalSource: src, alt: p.name, contentType: 'IMAGE' })),
      metafields: [
        ...mf('image_url', 'url', p.image),
        ...mf('rating', 'number_decimal', p.rating),
        ...mf('review_count', 'number_integer', p.reviews),
      ],
    };

    if (dryRun) {
      console.log(`dry   product ${handle}: ${variants.length} variants, ${input.files.length} images, ${input.metafields.length} metafields`);
      continue;
    }
    const res: any = gql(PRODUCT_SET, { input }, true);
    const errs = res.productSet.userErrors;
    if (errs.length) {
      console.error(`FAIL  product ${handle}:`, JSON.stringify(errs));
      process.exitCode = 1;
      continue;
    }
    created++;
    console.log(`ok    product ${handle} (${res.productSet.product.variantsCount.count} variants)`);
  }

  // ---- Collections (automated, by tag) ----
  let collectionsCreated = 0;
  for (const c of collections) {
    if (haveCollections.has(c.slug)) {
      console.log(`skip  collection ${c.slug} (exists)`);
      continue;
    }
    const input = {
      title: c.name,
      handle: c.slug,
      descriptionHtml: `<p>${esc(c.description)}</p>`,
      ...(c.image && { image: { src: c.image, altText: c.name } }),
      ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TAG', relation: 'EQUALS', condition: c.name }] },
    };
    if (dryRun) {
      console.log(`dry   collection ${c.slug} (tag = ${c.name})`);
      continue;
    }
    const res: any = gql(COLLECTION_CREATE, { input }, true);
    const errs = res.collectionCreate.userErrors;
    if (errs.length) {
      console.error(`FAIL  collection ${c.slug}:`, JSON.stringify(errs));
      process.exitCode = 1;
      continue;
    }
    collectionsCreated++;
    console.log(`ok    collection ${c.slug}`);
  }

  console.log(`\nDone: ${created} products and ${collectionsCreated} collections created.`);
}

main()
  .catch((e) => {
    console.error(e?.stderr?.toString?.() || e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
