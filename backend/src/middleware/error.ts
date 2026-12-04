import type { ErrorRequestHandler, RequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import { HttpError } from '../lib/http.js';
import { config } from '../config.js';

const PROBLEM = 'application/problem+json';

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).type(PROBLEM).json({
    type: 'about:blank',
    title: 'Not Found',
    status: 404,
    detail: `No route for ${req.method} ${req.path}`,
    instance: req.originalUrl,
  });
};

// Express 5 forwards rejected promises from async handlers here automatically.
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let status = 500;
  let title = 'Internal Server Error';
  let detail: string | undefined;
  let errors: unknown;

  if (err instanceof HttpError) {
    ({ status, title, detail } = err);
    errors = err.errors;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
    status = 404;
    title = 'Not Found';
  } else if (typeof err?.status === 'number' && err.status >= 400 && err.status < 500) {
    // body-parser errors: malformed JSON (400), payload too large (413), etc.
    status = err.status;
    title = err.type === 'entity.too.large' ? 'Payload Too Large' : 'Bad Request';
    detail = config.isProd ? undefined : err.message;
  }

  if (status >= 500) {
    // Never leak internals to clients; log server-side only.
    console.error(`[error] ${req.method} ${req.originalUrl}`, err);
  }

  if (res.headersSent) return;
  res.status(status).type(PROBLEM).json({
    type: 'about:blank',
    title,
    status,
    ...(detail ? { detail } : {}),
    ...(errors ? { errors } : {}),
    instance: req.originalUrl,
  });
};
