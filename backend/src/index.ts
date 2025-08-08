import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(helmet());
const corsOrigins = (process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175']).map(s => s.trim());
app.use(cors({ origin: corsOrigins, credentials: true }));
app.use(express.json());

// Root info route (helps when visiting http://localhost:4000/)
app.get('/', (_req, res) => {
  res.json({
    service: 'furniture-api',
    ok: true,
    routes: ['/api/health', '/api/products', '/api/collections']
  });
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/products', async (req, res) => {
  const { search, collection, minPrice, maxPrice, limit = '50' } = req.query;
  
  const where: any = {};
  
  if (search && typeof search === 'string') {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } }
    ];
  }
  
  if (collection && typeof collection === 'string') {
    where.collections = {
      some: { collection: { slug: collection } }
    };
  }
  
  if (minPrice && typeof minPrice === 'string') {
    const min = parseInt(minPrice, 10);
    if (!isNaN(min)) where.price = { ...where.price, gte: min };
  }
  
  if (maxPrice && typeof maxPrice === 'string') {
    const max = parseInt(maxPrice, 10);
    if (!isNaN(max)) where.price = { ...where.price, lte: max };
  }
  
  const take = Math.min(parseInt(String(limit), 10) || 50, 100);
  
  const products = await prisma.product.findMany({
    where,
    take,
    include: { variants: true, colors: true, collections: { include: { collection: true } } },
    orderBy: { createdAt: 'desc' }
  });
  
  res.json(products);
});

app.get('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  const product = await prisma.product.findUnique({
    where: { id },
    include: { variants: true, colors: true, collections: { include: { collection: true } } }
  });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});

app.get('/api/products/slug/:slug', async (req, res) => {
  const { slug } = req.params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { variants: true, colors: true, collections: { include: { collection: true } } }
  });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});

app.get('/api/collections', async (_req, res) => {
  const cols = await prisma.collection.findMany({ include: { products: true } });
  res.json(cols);
});

app.get('/api/collections/:slug', async (req, res) => {
  const { slug } = req.params;
  const col = await prisma.collection.findUnique({ where: { slug }, include: { products: { include: { product: true } } } });
  if (!col) return res.status(404).json({ message: 'Not found' });
  res.json(col);
});

const port = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(port, () => {
  console.log(`[server] listening on http://localhost:${port}`);
});
