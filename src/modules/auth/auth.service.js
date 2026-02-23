import { ROLES } from '../../config/constants.js';
import { conflict, notFound, unauthorized } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { hashPassword, verifyPassword } from '../../common/password.js';
import { schoolsRepo } from '../schools/schools.repo.js';
import { usersRepo } from '../users/users.repo.js';

const sign = (app, user) => {
  // Keep JWT payload lean.
  const payload = { sub: user._id.toString(), role: user.role };
  if (user.schoolId) payload.schoolId = user.schoolId.toString();
  return app.jwt.sign(payload);
};

export const authService = {
  async login(app, email, password) {
    // Auth check before sign.
    const user = await usersRepo.findByEmail(email);
    if (!user || !(await verifyPassword(user.passwordHash, password))) throw unauthorized('Invalid credentials');
    return { accessToken: sign(app, user) };
  },

  async createSchoolAdmin(email, password, schoolId) {
    if (await usersRepo.findByEmail(email)) throw conflict('Email already exists');
    const sid = toObjectId(schoolId, 'schoolId');
    if (!(await schoolsRepo.findById(sid))) throw notFound('School not found');
    const now = new Date();
    const user = { email, role: ROLES.SCHOOL_ADMIN, schoolId: sid, passwordHash: await hashPassword(password), createdAt: now, updatedAt: now };
    const { insertedId } = await usersRepo.insert(user);
    return { id: insertedId.toString(), email, role: user.role, schoolId };
  }
};
