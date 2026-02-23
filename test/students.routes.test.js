import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestApp, tokenHeader } from '../support/app-helper.js';

test('POST /students allows school_admin', async () => {
  const { studentsService } = await import('../src/modules/students/students.service.js');
  const old = studentsService.create;
  studentsService.create = async () => ({ id: 'st1' });
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '2', role: 'school_admin', schoolId: 's1' });
  const payload = { schoolId: '67bac6db4290ce0042e95f81', firstName: 'Ali', lastName: 'Hassan', email: 's@test.com' };
  const res = await app.inject({ method: 'POST', url: '/students', headers, payload });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().id, 'st1');
  studentsService.create = old;
  await app.close();
});

test('POST /students/:id/enroll forbids unknown roles', async () => {
  const app = await createTestApp();
  const headers = tokenHeader(app, { sub: '3', role: 'teacher', schoolId: 's1' });
  const res = await app.inject({ method: 'POST', url: '/students/67bac6db4290ce0042e95f81/enroll', headers, payload: { classroomId: '67bac6db4290ce0042e95f82' } });
  assert.equal(res.statusCode, 403);
  await app.close();
});
