import { z } from 'zod';

export const loginBody = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const createSchoolAdminBody = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  schoolId: z.string().min(1)
});

export const updateSchoolAdminBody = z.object({
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  schoolId: z.string().min(1).optional()
}).refine((v) => Object.keys(v).length > 0, { message: 'At least one field is required' });
