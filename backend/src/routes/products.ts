import { Router } from 'express';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { parse, notFound, HttpError } from '../lib/http.js';
import { config } from '../config.js';

const router = Router();

const productInclude = {
  variants: true,
  colors: true,
  collections: { include: { collection: true } },
} satisfies Prisma.ProductInclude;

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug').max(120);
const cents = z.coerce.number().int().min(0).max(100_000_000);

const ListQuery = z
  .object({
    search: z.string().trim().min(1).max(100).optional(),
    collection: slugSchema.optional(),
    minPrice: cents.optional(),
    maxPrice: cents.optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
  })
  .strict();

router.get('/', async (req, res) => {
  const q = parse(ListQuery, req.query);
  if (q.minPrice !== undefined && q.maxPrice !== undefined && q.minPrice > q.maxPrice) {
    throw new HttpError(400, 'Bad Request', 'minPrice must be less than or equal to maxPrice');
  }

  const where: Prisma.ProductWhereInput = {};
  if (q.search) {
    // Postgres needs an explicit case-insensitive mode; SQLite LIKE is already case-insensitive
    // and rejects the `mode` option.
    const match = (
      config.isSqlite ? { contains: q.search } : { contains: q.search, mode: 'insensitive' }
    ) as Prisma.StringFilter;
    where.OR = [{ name: match }, { description: match }];
  }
  if (q.collection) {
    where.collections = { some: { collection: { slug: q.collection } } };
  }
  if (q.minPrice !== undefined || q.maxPrice !== undefined) {
    where.price = { gte: q.minPrice, lte: q.maxPrice };
  }

  const products = await prisma.product.findMany({
    where,
    take: q.limit,
    include: productInclude,
    orderBy: { createdAt: 'desc' },
  });
  res.json(products);
});

router.get('/slug/:slug', async (req, res) => {
  const { slug } = parse(z.object({ slug: slugSchema }), req.params);
  const product = await prisma.product.findUnique({ where: { slug }, include: productInclude });
  if (!product) throw notFound('Product');
  res.json(product);
});

router.get('/:id', async (req, res) => {
  const { id } = parse(
    z.object({ id: z.coerce.number().int().positive().max(2_147_483_647) }),
    req.params,
  );
  const product = await prisma.product.findUnique({ where: { id }, include: productInclude });
  if (!product) throw notFound('Product');
  res.json(product);
});

export default router;
