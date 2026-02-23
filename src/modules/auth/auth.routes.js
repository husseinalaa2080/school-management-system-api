import { parse } from '../../common/parse.js';
import { authService } from './auth.service.js';
import { createSchoolAdminBody, loginBody, updateSchoolAdminBody } from './auth.schemas.js';
import { ROLES } from '../../config/constants.js';
import { adminsService } from './admins.service.js';
import { authDocs } from './auth.docs.js';

const superadminOnly = [ROLES.SUPERADMIN];

export default async function authRoutes(app) {
  app.post('/auth/login', { schema: authDocs.login }, async (req) => {
    const { email, password } = parse(loginBody, req.body);
    return authService.login(app, email, password);
  });

  app.post('/auth/school-admins', {
    schema: authDocs.createAdmin,
    preHandler: [app.authenticate, app.allowRoles(superadminOnly)]
  }, async (req) => {
    const { email, password, schoolId } = parse(createSchoolAdminBody, req.body);
    return authService.createSchoolAdmin(email, password, schoolId);
  });

  app.get('/auth/school-admins', { schema: authDocs.listAdmins, preHandler: [app.authenticate, app.allowRoles(superadminOnly)] }, () => adminsService.list());
  app.patch('/auth/school-admins/:id', { schema: authDocs.updateAdmin, preHandler: [app.authenticate, app.allowRoles(superadminOnly)] }, (req) => {
    return adminsService.update(req.params.id, parse(updateSchoolAdminBody, req.body));
  });
  app.delete('/auth/school-admins/:id', { schema: authDocs.deleteAdmin, preHandler: [app.authenticate, app.allowRoles(superadminOnly)] }, (req) => adminsService.remove(req.params.id));
  app.get('/auth/me', { schema: authDocs.me, preHandler: [app.authenticate] }, async (req) => req.user);
}
