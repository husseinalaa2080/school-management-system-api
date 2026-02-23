import { authErrors, bearer, idParams, okArray, schoolIdQuery, success } from '../../common/openapi.js';

const studentView = {
  type: 'object',
  properties: {
    id: { type: 'string' }, schoolId: { type: 'string' }, classroomId: { type: 'string' },
    firstName: { type: 'string' }, lastName: { type: 'string' }, email: { type: 'string', format: 'email' },
    status: { type: 'string' }, createdAt: { type: 'string' }, updatedAt: { type: 'string' }
  }
};

const studentBody = {
  type: 'object',
  required: ['schoolId', 'firstName', 'lastName', 'email'],
  properties: {
    schoolId: { type: 'string' }, classroomId: { type: 'string' }, firstName: { type: 'string' },
    lastName: { type: 'string' }, email: { type: 'string', format: 'email' }, status: { type: 'string' }
  }
};

const studentPatch = { type: 'object', properties: { classroomId: { type: 'string' }, firstName: { type: 'string' }, lastName: { type: 'string' }, status: { type: 'string' } } };
const enrollBody = { type: 'object', required: ['classroomId'], properties: { classroomId: { type: 'string' } } };
const transferBody = { type: 'object', required: ['toClassroomId'], properties: { toClassroomId: { type: 'string' } } };

export const studentsDocs = {
  list: { tags: ['Students'], operationId: 'listStudents', summary: 'List students by school scope', security: bearer, querystring: schoolIdQuery, response: { ...okArray(studentView), ...authErrors } },
  get: { tags: ['Students'], operationId: 'getStudent', summary: 'Get student by id', security: bearer, params: idParams, response: { 200: studentView, ...authErrors } },
  create: { tags: ['Students'], operationId: 'createStudent', summary: 'Create student', security: bearer, body: studentBody, response: { 200: studentView, ...authErrors } },
  update: { tags: ['Students'], operationId: 'updateStudent', summary: 'Update student', security: bearer, params: idParams, body: studentPatch, response: { 200: studentView, ...authErrors } },
  remove: { tags: ['Students'], operationId: 'deleteStudent', summary: 'Delete student', security: bearer, params: idParams, response: { ...success, ...authErrors } },
  enroll: { tags: ['Students'], operationId: 'enrollStudent', summary: 'Enroll student to classroom', security: bearer, params: idParams, body: enrollBody, response: { 200: studentView, ...authErrors } },
  transfer: { tags: ['Students'], operationId: 'transferStudent', summary: 'Transfer student to another classroom', security: bearer, params: idParams, body: transferBody, response: { 200: studentView, ...authErrors } }
};
