import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestApp } from '../support/app-helper.js';

test('GET /health returns ok', async () => {
  const app = await createTestApp();
  const res = await app.inject({ method: 'GET', url: '/health' });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().status, 'ok');
  await app.close();
});
