import { env } from './config/env.js';
import { ensureIndexes } from './db/indexes.js';
import { closeDb, connectDb } from './db/mongo.js';
import { buildApp } from './app.js';
import { ensureSuperadmin } from './modules/auth/bootstrap.js';

const start = async () => {
  // Boot DB before app.
  await connectDb();
  await ensureIndexes();
  await ensureSuperadmin();
  const app = await buildApp();
  await app.listen({ host: '0.0.0.0', port: env.PORT });
};

start().catch(async (err) => {
  console.error(err);
  await closeDb();
  process.exit(1);
});
