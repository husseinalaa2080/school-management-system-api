import { z } from 'zod';

export const createStudentBody = z.object({
  schoolId: z.string().min(1),
  classroomId: z.string().min(1).optional(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  status: z.enum(['pending', 'enrolled', 'transferred']).default('pending')
});

export const updateStudentBody = createStudentBody.omit({ schoolId: true, email: true }).partial().refine((v) => Object.keys(v).length > 0, { message: 'At least one field is required' });
export const enrollBody = z.object({ classroomId: z.string().min(1) });
export const transferBody = z.object({ toClassroomId: z.string().min(1) });
