import { badRequest } from './http-error.js';

export const parse = (schema, data) => {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  throw badRequest('Validation failed', result.error.flatten());
};
