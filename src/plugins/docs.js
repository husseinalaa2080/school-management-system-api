import fp from 'fastify-plugin';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';

export default fp(async (app) => {
  await app.register(swagger, {
    openapi: {
      info: { title: 'School Management API', version: '1.0.0' },
      tags: [{ name: 'Auth' }, { name: 'Schools' }, { name: 'Classrooms' }, { name: 'Students' }],
      components: {
        securitySchemes: {
          bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
        }
      }
    }
  });
  await app.register(swaggerUi, { routePrefix: '/docs' });
});
