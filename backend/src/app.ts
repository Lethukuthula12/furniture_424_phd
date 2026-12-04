import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { config } from './config.js';
import { prisma } from './lib/prisma.js';
import productsRouter from './routes/products.js';
import collectionsRouter from './routes/collections.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';

export function createApp() {
  const app = express();

  // Correct client IPs (for rate limiting/logs) when behind a reverse proxy.
  app.set('trust proxy', config.trustProxy);

  // The API only ever returns JSON, so lock the CSP right down.
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] },
      },
      crossOriginResourcePolicy: { policy: 'same-site' },
    }),
  );

  app.use(
    cors({
      origin: config.corsOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
      credentials: false,
      maxAge: 600,
    }),
  );

  app.use(express.json({ limit: '50kb' }));

  // Liveness / readiness — registered before the limiter so uptime checks are never throttled.
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });
  app.get('/api/ready', async (_req, res) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      res.json({ ok: true, db: 'up' });
    } catch {
      res.status(503).json({ ok: false, db: 'down' });
    }
  });

  const v1 = express.Router();
  v1.use(
    rateLimit({
      windowMs: 60_000,
      limit: config.rateLimitPerMinute,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      handler: (req, res) => {
        res.status(429).type('application/problem+json').json({
          type: 'about:blank',
          title: 'Too Many Requests',
          status: 429,
          detail: 'Rate limit exceeded, please slow down',
          instance: req.originalUrl,
        });
      },
    }),
  );
  v1.use('/products', productsRouter);
  v1.use('/collections', collectionsRouter);
  app.use('/api/v1', v1);

  app.get('/', (_req, res) => {
    res.json({ service: 'studio424-api', ok: true, version: 'v1' });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
