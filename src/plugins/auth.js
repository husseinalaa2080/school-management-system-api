import fp from 'fastify-plugin';
import fastifyJwt from '@fastify/jwt';
import { env } from '../config/env.js';
import { forbidden, unauthorized } from '../common/http-error.js';

export default fp(async (app) => {
  await app.register(fastifyJwt, { secret: env.JWT_SECRET });

  app.decorate('authenticate', async (req) => {
    // Bad token, hard fail.
    try { await req.jwtVerify(); } catch { throw unauthorized(); }
  });

  app.decorate('allowRoles', (roles) => async (req) => {
    // Don't trust client role.
    if (!roles.includes(req.user.role)) throw forbidden();
  });
});
