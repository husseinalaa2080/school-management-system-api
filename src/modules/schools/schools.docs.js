import { authErrors, bearer, idParams, okArray, schoolIdQuery, success } from '../../common/openapi.js';

const schoolView = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    code: { type: 'string' },
    address: { type: 'string' },
    metadata: { type: 'object' },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' }
  }
};

const schoolBody = {
  type: 'object',
  required: ['name', 'code', 'address'],
  properties: {
    name: { type: 'string' }, code: { type: 'string' },
    address: { type: 'string' }, metadata: { type: 'object' }
  }
};

export const schoolsDocs = {
  list: { tags: ['Schools'], operationId: 'listSchools', summary: 'List schools by role scope', security: bearer, querystring: schoolIdQuery, response: { ...okArray(schoolView), ...authErrors } },
  get: { tags: ['Schools'], operationId: 'getSchool', summary: 'Get school by id', security: bearer, params: idParams, response: { 200: schoolView, ...authErrors } },
  create: { tags: ['Schools'], operationId: 'createSchool', summary: 'Create school (superadmin)', security: bearer, body: schoolBody, response: { 200: schoolView, ...authErrors } },
  update: { tags: ['Schools'], operationId: 'updateSchool', summary: 'Update school (superadmin)', security: bearer, params: idParams, body: { type: 'object', properties: schoolBody.properties }, response: { 200: schoolView, ...authErrors } },
  remove: { tags: ['Schools'], operationId: 'deleteSchool', summary: 'Delete school (superadmin)', security: bearer, params: idParams, response: { ...success, ...authErrors } }
};
