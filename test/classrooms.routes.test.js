import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestApp, tokenHeader } from '../support/app-helper.js';

test('POST /classrooms allows school_admin', async () => {
  const { classroomsService } = await import('../src/modules/classrooms/classrooms.service.js');
  const old = classroomsService.create;
  classroomsService.create = async () => ({ id: 'c1' });
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '2', role: 'school_admin', schoolId: 's1' });
  const payload = { schoolId: '67bac6db4290ce0042e95f81', name: 'A1', level: '1', capacity: 20, resources: [] };
  const res = await app.inject({ method: 'POST', url: '/classrooms', headers, payload });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().id, 'c1');
  classroomsService.create = old;
  await app.close();
});

test('POST /classrooms forbids unknown roles', async () => {
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '3', role: 'teacher', schoolId: 's1' });
  const payload = { schoolId: '67bac6db4290ce0042e95f81', name: 'A1', level: '1', capacity: 20, resources: [] };
  const res = await app.inject({ method: 'POST', url: '/classrooms', headers, payload });
  assert.equal(res.statusCode, 403);
  await app.close();
});
