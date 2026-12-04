/**
 * Exports the catalogue to a Shopify product-import CSV (Admin → Products → Import).
 *
 *   npx tsx src/scripts/export-shopify-csv.ts [outfile]     # default: ../shopify-import/products.csv
 *
 * Mapping:
 * - Variants (sizes/shapes) → Option1 "Size", Colors → Option2 "Color"; one row per combination.
 * - Prices are stored in cents → written as rands ("8999.00"). originalPrice → Compare At Price.
 * - Collections can't be assigned by CSV, so they become tags; create automated collections
 *   in Shopify with the condition "Product tag is equal to <collection name>".
 * - The badge (e.g. "New", "Sale") is added as a tag too.
 * - Inventory is not tracked and weights are blank: set both in Shopify before launch.
 */
import 'dotenv/config';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const outFile = resolve(process.argv[2] ?? '../shopify-import/products.csv');

const HEADERS = [
  'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Type', 'Tags', 'Published',
  'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value',
  'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Policy',
  'Variant Fulfillment Service', 'Variant Price', 'Variant Compare At Price',
  'Variant Requires Shipping', 'Variant Taxable', 'Image Src', 'Image Position', 'Image Alt Text',
  'Variant Image', 'Status',
] as const;
type Row = Partial<Record<(typeof HEADERS)[number], string>>;

const rands = (cents: number) => (cents / 100).toFixed(2);
const csvCell = (v = '') => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const handleFor = (name: string) =>
  name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const skuPart = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 6);

async function main() {
  const products = await prisma.product.findMany({
    include: { variants: true, colors: true, collections: { include: { collection: true } } },
    orderBy: { id: 'asc' },
  });

  const rows: Row[] = [];
  const types = new Set(['Living Room', 'Dining Room', 'Bedroom', 'Office Furniture', 'Storage', 'Home Office']);

  for (const p of products) {
    const handle = p.slug || handleFor(p.name);
    const collectionNames = p.collections.map((pc) => pc.collection.name);
    const tags = [...collectionNames, ...(p.badge ? [p.badge] : [])];
    const sizes = p.variants.length ? p.variants : [{ name: '', price: p.price }];
    const colors = p.colors.length ? p.colors : [{ name: '', image: '' }];

    // Product-level images: main image first, then each colour image (deduplicated).
    const images = [...new Set([p.image, ...p.colors.map((c) => c.image)].filter(Boolean))];

    let line = 0;
    for (const size of sizes) {
      for (const color of colors) {
        const first = line === 0;
        const compareAt =
          p.originalPrice && size.price === p.price && p.originalPrice > p.price ? rands(p.originalPrice) : '';
        rows.push({
          Handle: handle,
          ...(first && {
            Title: p.name,
            'Body (HTML)': `<p>${escapeHtml(p.description)}</p>`,
            Vendor: 'Studio 424',
            Type: collectionNames.find((n) => types.has(n)) ?? 'Furniture',
            Tags: tags.join(', '),
            Published: 'TRUE',
            Status: 'active',
          }),
          'Option1 Name': first ? (p.variants.length ? 'Size' : 'Title') : '',
          'Option1 Value': size.name || 'Default Title',
          ...(p.colors.length > 0 && { 'Option2 Name': first ? 'Color' : '', 'Option2 Value': color.name }),
          'Variant SKU': ['S424', p.id, skuPart(size.name), skuPart(color.name)].filter(Boolean).join('-'),
          'Variant Grams': '',
          'Variant Inventory Tracker': '',
          'Variant Inventory Policy': 'deny',
          'Variant Fulfillment Service': 'manual',
          'Variant Price': rands(size.price),
          'Variant Compare At Price': compareAt,
          'Variant Requires Shipping': 'TRUE',
          'Variant Taxable': 'TRUE',
          'Variant Image': color.image || '',
          ...(line < images.length && {
            'Image Src': images[line],
            'Image Position': String(line + 1),
            'Image Alt Text': p.name,
          }),
        });
        line++;
      }
    }
    // More images than variant rows: add image-only rows.
    for (; line < images.length; line++) {
      rows.push({ Handle: handle, 'Image Src': images[line], 'Image Position': String(line + 1), 'Image Alt Text': p.name });
    }
  }

  const csv = [HEADERS.join(','), ...rows.map((r) => HEADERS.map((h) => csvCell(r[h])).join(','))].join('\r\n');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, csv + '\r\n', 'utf8');

  const variantRows = rows.filter((r) => r['Variant Price']).length;
  console.log(`Wrote ${products.length} products, ${variantRows} variants → ${outFile}`);
  console.log(`Tags to turn into collections: ${[...new Set(rows.flatMap((r) => (r.Tags ? r.Tags.split(', ') : [])))].join(' | ')}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
