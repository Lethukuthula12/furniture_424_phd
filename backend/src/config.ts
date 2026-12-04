import 'dotenv/config';
import { z } from 'zod';

// Validate environment once at startup — fail fast on bad/missing config.
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  CORS_ORIGINS: z.string().optional(),
  // Number of reverse proxies in front of the API (Render/Cloudflare etc.). 0 locally.
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(1).default(120),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('[config] Invalid environment:', z.prettifyError(parsed.error));
  process.exit(1);
}
const env = parsed.data;

const DEV_ORIGINS = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];
const corsOrigins = env.CORS_ORIGINS
  ? env.CORS_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
  : [];

if (env.NODE_ENV === 'production') {
  if (corsOrigins.length === 0) {
    console.error('[config] CORS_ORIGINS must be set in production');
    process.exit(1);
  }
  if (corsOrigins.some((o) => !o.startsWith('https://'))) {
    console.error('[config] CORS_ORIGINS must all be https:// in production');
    process.exit(1);
  }
}

export const config = {
  env: env.NODE_ENV,
  isProd: env.NODE_ENV === 'production',
  port: env.PORT,
  databaseUrl: env.DATABASE_URL,
  isSqlite: env.DATABASE_URL.startsWith('file:'),
  corsOrigins: corsOrigins.length ? corsOrigins : DEV_ORIGINS,
  trustProxy: env.TRUST_PROXY,
  rateLimitPerMinute: env.RATE_LIMIT_PER_MINUTE,
} as const;
