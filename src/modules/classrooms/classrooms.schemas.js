import { z } from 'zod';

export const createClassroomBody = z.object({
  schoolId: z.string().min(1),
  name: z.string().min(2),
  level: z.string().min(1),
  capacity: z.coerce.number().int().positive(),
  resources: z.array(z.string()).default([])
});

export const updateClassroomBody = createClassroomBody.omit({ schoolId: true }).partial().refine((v) => Object.keys(v).length > 0, { message: 'At least one field is required' });
