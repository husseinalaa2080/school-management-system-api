import { parse } from '../../common/parse.js';
import { ROLES } from '../../config/constants.js';
import { createSchoolBody, updateSchoolBody } from './schools.schemas.js';
import { schoolsService } from './schools.service.js';
import { schoolsDocs } from './schools.docs.js';

export default async function schoolsRoutes(app) {
  app.get('/schools', { schema: schoolsDocs.list, preHandler: [app.authenticate] }, (req) => schoolsService.list(req.user));
  app.get('/schools/:id', { schema: schoolsDocs.get, preHandler: [app.authenticate] }, (req) => schoolsService.get(req.user, req.params.id));

  app.post('/schools', { schema: schoolsDocs.create, preHandler: [app.authenticate, app.allowRoles([ROLES.SUPERADMIN])] }, (req) => {
    return schoolsService.create(parse(createSchoolBody, req.body));
  });

  app.patch('/schools/:id', { schema: schoolsDocs.update, preHandler: [app.authenticate, app.allowRoles([ROLES.SUPERADMIN])] }, (req) => {
    return schoolsService.update(req.params.id, parse(updateSchoolBody, req.body));
  });

  app.delete('/schools/:id', { schema: schoolsDocs.remove, preHandler: [app.authenticate, app.allowRoles([ROLES.SUPERADMIN])] }, (req) => {
    return schoolsService.remove(req.params.id);
  });
}
