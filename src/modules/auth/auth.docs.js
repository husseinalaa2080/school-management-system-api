import { authErrors, bearer, idParams, ok, okArray, success } from '../../common/openapi.js';

const adminView = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    email: { type: 'string', format: 'email' },
    role: { type: 'string', enum: ['school_admin'] },
    schoolId: { type: 'string' }
  }
};

const adminBody = {
  type: 'object',
  required: ['email', 'password', 'schoolId'],
  properties: {
    email: { type: 'string', format: 'email' },
    password: { type: 'string', minLength: 8 },
    schoolId: { type: 'string' }
  }
};

const adminPatchBody = { type: 'object', properties: adminBody.properties };

export const authDocs = {
  login: { tags: ['Auth'], operationId: 'login', summary: 'Login with email/password', body: { type: 'object', required: ['email', 'password'], properties: { email: { type: 'string', format: 'email' }, password: { type: 'string', minLength: 8 } } }, response: { ...ok({ accessToken: { type: 'string' } }), ...authErrors } },
  createAdmin: { tags: ['Auth'], operationId: 'createSchoolAdmin', summary: 'Create school admin', security: bearer, body: adminBody, response: { 200: adminView, ...authErrors } },
  listAdmins: { tags: ['Auth'], operationId: 'listSchoolAdmins', summary: 'List school admins', security: bearer, response: { ...okArray(adminView), ...authErrors } },
  updateAdmin: { tags: ['Auth'], operationId: 'updateSchoolAdmin', summary: 'Update school admin', security: bearer, params: idParams, body: adminPatchBody, response: { 200: adminView, ...authErrors } },
  deleteAdmin: { tags: ['Auth'], operationId: 'deleteSchoolAdmin', summary: 'Delete school admin', security: bearer, params: idParams, response: { ...success, ...authErrors } },
  me: { tags: ['Auth'], operationId: 'currentUser', summary: 'Get current JWT payload', security: bearer, response: { ...ok({ sub: { type: 'string' }, role: { type: 'string' }, schoolId: { type: 'string' } }), ...authErrors } }
};
