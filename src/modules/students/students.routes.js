import { parse } from '../../common/parse.js';
import { ROLES } from '../../config/constants.js';
import { createStudentBody, enrollBody, transferBody, updateStudentBody } from './students.schemas.js';
import { studentsService } from './students.service.js';
import { studentsDocs } from './students.docs.js';

export default async function studentsRoutes(app) {
  const allowed = [ROLES.SUPERADMIN, ROLES.SCHOOL_ADMIN];
  const pre = [app.authenticate, app.allowRoles(allowed)];
  app.get('/students', { schema: studentsDocs.list, preHandler: pre }, (req) => studentsService.list(req.user, req.query.schoolId));
  app.get('/students/:id', { schema: studentsDocs.get, preHandler: pre }, (req) => studentsService.get(req.user, req.params.id));

  app.post('/students', { schema: studentsDocs.create, preHandler: pre }, (req) => {
    return studentsService.create(req.user, parse(createStudentBody, req.body));
  });

  app.patch('/students/:id', { schema: studentsDocs.update, preHandler: pre }, (req) => {
    return studentsService.update(req.user, req.params.id, parse(updateStudentBody, req.body));
  });

  app.delete('/students/:id', { schema: studentsDocs.remove, preHandler: pre }, (req) => studentsService.remove(req.user, req.params.id));
  app.post('/students/:id/enroll', { schema: studentsDocs.enroll, preHandler: pre }, (req) => studentsService.enroll(req.user, req.params.id, parse(enrollBody, req.body).classroomId));
  app.post('/students/:id/transfer', { schema: studentsDocs.transfer, preHandler: pre }, (req) => studentsService.transfer(req.user, req.params.id, parse(transferBody, req.body).toClassroomId));
}
