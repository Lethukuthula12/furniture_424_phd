import type { ZodType } from 'zod';

/** An error that maps directly to an RFC 9457 problem+json response. */
export class HttpError extends Error {
  constructor(
    public status: number,
    public title: string,
    public detail?: string,
    public errors?: { path: string; message: string }[],
  ) {
    super(detail ?? title);
  }
}

export const notFound = (what = 'Resource') => new HttpError(404, 'Not Found', `${what} not found`);

/** Parse untrusted input with a zod schema; throws a 400 HttpError listing each invalid field. */
export function parse<T>(schema: ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new HttpError(
      400,
      'Bad Request',
      'One or more parameters are invalid',
      result.error.issues.map((i) => ({ path: i.path.join('.') || '(root)', message: i.message })),
    );
  }
  return result.data;
}
