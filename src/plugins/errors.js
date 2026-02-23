import fp from 'fastify-plugin';
import { HttpError } from '../common/http-error.js';

export default fp(async (app) => {
  app.setErrorHandler((error, req, reply) => {
    // Keep errors predictable.
    if (error instanceof HttpError) {
      return reply.code(error.status).send({
        error: error.code,
        message: error.message,
        details: error.details
      });
    }
    req.log.error(error);
    return reply.code(500).send({ error: 'internal_error', message: 'Internal server error' });
  });
});
