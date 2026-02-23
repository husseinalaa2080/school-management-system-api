import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestApp, tokenHeader } from '../support/app-helper.js';

test('POST /auth/login proxies auth service', async () => {
  const { authService } = await import('../src/modules/auth/auth.service.js');
  const old = authService.login;
  authService.login = async () => ({ accessToken: 't' });
  const app = await createTestApp();
  const res = await app.inject({ method: 'POST', url: '/auth/login', payload: { email: 'a@b.com', password: '12345678' } });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().accessToken, 't');
  authService.login = old;
  await app.close();
});

test('GET /auth/school-admins allows superadmin', async () => {
  const { adminsService } = await import('../src/modules/auth/admins.service.js');
  const old = adminsService.list;
  adminsService.list = async () => ([{ id: '1', email: 'x@y.com', role: 'school_admin', schoolId: 's1' }]);
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '1', role: 'superadmin' });
  const res = await app.inject({ method: 'GET', url: '/auth/school-admins', headers });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().length, 1);
  adminsService.list = old;
  await app.close();
});

test('GET /auth/school-admins forbids school admin', async () => {
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '2', role: 'school_admin', schoolId: 's1' });
  const res = await app.inject({ method: 'GET', url: '/auth/school-admins', headers });
  assert.equal(res.statusCode, 403);
  await app.close();
});
