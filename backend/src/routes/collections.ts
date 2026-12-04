import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { parse, notFound } from '../lib/http.js';

const router = Router();

router.get('/', async (_req, res) => {
  const cols = await prisma.collection.findMany({ include: { products: true } });
  res.json(cols);
});

router.get('/:slug', async (req, res) => {
  const { slug } = parse(
    z.object({ slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug').max(120) }),
    req.params,
  );
  const col = await prisma.collection.findUnique({
    where: { slug },
    include: { products: { include: { product: true } } },
  });
  if (!col) throw notFound('Collection');
  res.json(col);
});

export default router;
