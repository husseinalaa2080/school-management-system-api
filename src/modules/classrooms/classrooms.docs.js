import { authErrors, bearer, idParams, okArray, schoolIdQuery, success } from '../../common/openapi.js';

const classroomView = {
  type: 'object',
  properties: {
    id: { type: 'string' }, schoolId: { type: 'string' },
    name: { type: 'string' }, level: { type: 'string' },
    capacity: { type: 'number' }, resources: { type: 'array', items: { type: 'string' } },
    createdAt: { type: 'string' }, updatedAt: { type: 'string' }
  }
};

const classroomBody = {
  type: 'object',
  required: ['schoolId', 'name', 'level', 'capacity'],
  properties: {
    schoolId: { type: 'string' }, name: { type: 'string' }, level: { type: 'string' },
    capacity: { type: 'number' }, resources: { type: 'array', items: { type: 'string' } }
  }
};

const classroomPatch = { type: 'object', properties: { name: { type: 'string' }, level: { type: 'string' }, capacity: { type: 'number' }, resources: { type: 'array', items: { type: 'string' } } } };

export const classroomsDocs = {
  list: { tags: ['Classrooms'], operationId: 'listClassrooms', summary: 'List classrooms by school scope', security: bearer, querystring: schoolIdQuery, response: { ...okArray(classroomView), ...authErrors } },
  get: { tags: ['Classrooms'], operationId: 'getClassroom', summary: 'Get classroom by id', security: bearer, params: idParams, response: { 200: classroomView, ...authErrors } },
  create: { tags: ['Classrooms'], operationId: 'createClassroom', summary: 'Create classroom', security: bearer, body: classroomBody, response: { 200: classroomView, ...authErrors } },
  update: { tags: ['Classrooms'], operationId: 'updateClassroom', summary: 'Update classroom', security: bearer, params: idParams, body: classroomPatch, response: { 200: classroomView, ...authErrors } },
  remove: { tags: ['Classrooms'], operationId: 'deleteClassroom', summary: 'Delete classroom', security: bearer, params: idParams, response: { ...success, ...authErrors } }
};
