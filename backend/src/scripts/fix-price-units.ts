/**
 * One-off data fix: prices were stored in whole rands (e.g. 8999 = R8,999) but the schema and
 * UI treat them as cents. Multiplies Product.price, Product.originalPrice and Variant.price by 100.
 *
 *   npx tsx src/scripts/fix-price-units.ts           # dry run — prints what would change
 *   npx tsx src/scripts/fix-price-units.ts --apply   # performs the update in one transaction
 *
 * Guard: refuses to run if any price already looks like cents (>= R10,000.00 stored as >= 1,000,000
 * is impossible for rands in this catalogue's range, so its presence means the fix already ran).
 */
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const apply = process.argv.includes('--apply');
const ALREADY_CENTS_THRESHOLD = 1_000_000;

async function main() {
  const products = await prisma.product.findMany({ select: { id: true, name: true, price: true, originalPrice: true } });
  const variants = await prisma.variant.findMany({ select: { id: true, price: true } });

  const max = Math.max(0, ...products.map((p) => p.price), ...variants.map((v) => v.price));
  if (max >= ALREADY_CENTS_THRESHOLD) {
    console.error(`Aborting: max stored price is ${max}, which looks like cents already. Nothing changed.`);
    process.exitCode = 1;
    return;
  }

  for (const p of products) {
    console.log(`${p.name.padEnd(32)} ${String(p.price).padStart(8)} -> ${String(p.price * 100).padStart(10)}  (R${p.price.toLocaleString('en-ZA')})`);
  }
  console.log(`${products.length} products, ${variants.length} variants`);

  if (!apply) {
    console.log('\nDry run only. Re-run with --apply to write these changes.');
    return;
  }

  await prisma.$transaction([
    ...products.map((p) =>
      prisma.product.update({
        where: { id: p.id },
        data: { price: p.price * 100, originalPrice: p.originalPrice == null ? null : p.originalPrice * 100 },
      }),
    ),
    ...variants.map((v) => prisma.variant.update({ where: { id: v.id }, data: { price: v.price * 100 } })),
  ]);
  console.log('Applied.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
