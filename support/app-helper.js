const seedEnv = () => {
  process.env.MONGO_URI ??= 'mongodb://127.0.0.1:27017';
  process.env.MONGO_DB ??= 'test_db';
  process.env.JWT_SECRET ??= 'test_secret_1234567890';
  process.env.SUPERADMIN_EMAIL ??= 'superadmin@test.local';
  process.env.SUPERADMIN_PASSWORD ??= 'ChangeMe123!';
  process.env.NODE_ENV ??= 'test';
  process.env.RATE_LIMIT_MAX ??= '1000';
  process.env.RATE_LIMIT_WINDOW ??= '1 minute';
};

export const createTestApp = async () => {
  seedEnv();
  const { buildApp } = await import('../src/app.js');
  return buildApp();
};

export const tokenHeader = (app, payload) => {
  const token = app.jwt.sign(payload);
  return { authorization: `Bearer ${token}` };
};
