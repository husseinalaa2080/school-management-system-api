import { parse } from '../../common/parse.js';
import { ROLES } from '../../config/constants.js';
import { createClassroomBody, updateClassroomBody } from './classrooms.schemas.js';
import { classroomsService } from './classrooms.service.js';
import { classroomsDocs } from './classrooms.docs.js';

export default async function classroomsRoutes(app) {
  const allowed = [ROLES.SUPERADMIN, ROLES.SCHOOL_ADMIN];
  const pre = [app.authenticate, app.allowRoles(allowed)];
  app.get('/classrooms', { schema: classroomsDocs.list, preHandler: pre }, (req) => {
    return classroomsService.list(req.user, req.query.schoolId);
  });

  app.get('/classrooms/:id', { schema: classroomsDocs.get, preHandler: pre }, (req) => classroomsService.get(req.user, req.params.id));

  app.post('/classrooms', { schema: classroomsDocs.create, preHandler: pre }, (req) => {
    return classroomsService.create(req.user, parse(createClassroomBody, req.body));
  });

  app.patch('/classrooms/:id', { schema: classroomsDocs.update, preHandler: pre }, (req) => {
    return classroomsService.update(req.user, req.params.id, parse(updateClassroomBody, req.body));
  });

  app.delete('/classrooms/:id', { schema: classroomsDocs.remove, preHandler: pre }, (req) => classroomsService.remove(req.user, req.params.id));
}
