import { conflict, notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { hashPassword } from '../../common/password.js';
import { schoolsRepo } from '../schools/schools.repo.js';
import { usersRepo } from '../users/users.repo.js';

const view = (u) => ({ id: u._id.toString(), email: u.email, role: u.role, schoolId: u.schoolId?.toString() });

export const adminsService = {
  async list() {
    // Only school admins list.
    return (await usersRepo.findAllSchoolAdmins()).map(view);
  },

  async update(id, data) {
    // Ensure target is admin.
    const user = await usersRepo.findById(toObjectId(id));
    if (!user || user.role !== 'school_admin') throw notFound('School admin not found');
    if (data.email && data.email !== user.email && (await usersRepo.findByEmail(data.email))) {
      throw conflict('Email already exists');
    }
    const schoolId = data.schoolId ? toObjectId(data.schoolId, 'schoolId') : user.schoolId;
    if (schoolId && !(await schoolsRepo.findById(schoolId))) throw notFound('School not found');
    const passwordHash = data.password ? await hashPassword(data.password) : user.passwordHash;
    const patch = { email: data.email || user.email, schoolId, passwordHash, updatedAt: new Date() };
    return view(await usersRepo.updateById(user._id, patch));
  },

  async remove(id) {
    const user = await usersRepo.findById(toObjectId(id));
    if (!user || user.role !== 'school_admin') throw notFound('School admin not found');
    await usersRepo.deleteById(user._id);
    return { success: true };
  }
};
