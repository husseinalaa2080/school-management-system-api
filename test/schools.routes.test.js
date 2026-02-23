import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestApp, tokenHeader } from '../support/app-helper.js';

test('POST /schools allows superadmin', async () => {
  const { schoolsService } = await import('../src/modules/schools/schools.service.js');
  const old = schoolsService.create;
  schoolsService.create = async (body) => ({ id: 's1', ...body });
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '1', role: 'superadmin' });
  const payload = { name: 'Ab', code: 'A1', address: 'Cairo' };
  const res = await app.inject({ method: 'POST', url: '/schools', headers, payload });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().id, 's1');
  schoolsService.create = old;
  await app.close();
});

test('POST /schools forbids school_admin', async () => {
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '2', role: 'school_admin', schoolId: 's1' });
  const payload = { name: 'A', code: 'A1', address: 'Cairo' };
  const res = await app.inject({ method: 'POST', url: '/schools', headers, payload });
  assert.equal(res.statusCode, 403);
  await app.close();
});
