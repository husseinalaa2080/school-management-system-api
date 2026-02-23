import { z } from 'zod';

export const createSchoolBody = z.object({
  name: z.string().min(2),
  code: z.string().min(2).max(30),
  address: z.string().min(2),
  metadata: z.record(z.any()).optional()
});

export const updateSchoolBody = createSchoolBody.partial().refine((v) => Object.keys(v).length > 0, { message: 'At least one field is required' });
