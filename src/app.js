import Fastify from 'fastify';
import { env } from './config/env.js';
import authPlugin from './plugins/auth.js';
import docsPlugin from './plugins/docs.js';
import errorsPlugin from './plugins/errors.js';
import securityPlugin from './plugins/security.js';
import authRoutes from './modules/auth/auth.routes.js';
import schoolsRoutes from './modules/schools/schools.routes.js';
import classroomsRoutes from './modules/classrooms/classrooms.routes.js';
import studentsRoutes from './modules/students/students.routes.js';

export const buildApp = async () => {
  const app = Fastify({ logger: { level: env.LOG_LEVEL } });
  // Plugin order matters.
  await app.register(errorsPlugin);
  await app.register(securityPlugin);
  await app.register(authPlugin);
  if (env.NODE_ENV !== 'production') await app.register(docsPlugin);
  // Mount feature routes.
  await app.register(authRoutes);
  await app.register(schoolsRoutes);
  await app.register(classroomsRoutes);
  await app.register(studentsRoutes);
  app.get('/health', async () => ({ status: 'ok' }));
  return app;
};
