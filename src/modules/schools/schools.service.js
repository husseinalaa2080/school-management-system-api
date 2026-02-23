import { conflict, forbidden, notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { ROLES } from '../../config/constants.js';
import { schoolsRepo } from './schools.repo.js';

const view = (d) => ({ id: d._id.toString(), name: d.name, code: d.code, address: d.address, metadata: d.metadata, createdAt: d.createdAt, updatedAt: d.updatedAt });

export const schoolsService = {
  async create(data) {
    // School code stays unique.
    if ((await schoolsRepo.find({ code: data.code })).length) throw conflict('School code exists');
    const now = new Date();
    const { insertedId } = await schoolsRepo.insert({ ...data, createdAt: now, updatedAt: now });
    const doc = await schoolsRepo.findById(insertedId);
    return view(doc);
  },

  async list(user) {
    // Role decides query scope.
    if (user.role === ROLES.SUPERADMIN) return (await schoolsRepo.find()).map(view);
    return (await schoolsRepo.find({ _id: toObjectId(user.schoolId, 'schoolId') })).map(view);
  },

  async get(user, id) {
    // School admin: own school.
    if (user.role === ROLES.SCHOOL_ADMIN && user.schoolId !== id) throw forbidden();
    const doc = await schoolsRepo.findById(toObjectId(id));
    if (!doc) throw notFound('School not found');
    return view(doc);
  },

  async update(id, data) {
    const now = new Date();
    const doc = await schoolsRepo.updateById(toObjectId(id), { ...data, updatedAt: now });
    if (!doc) throw notFound('School not found');
    return view(doc);
  },

  async remove(id) {
    const doc = await schoolsRepo.deleteById(toObjectId(id));
    if (!doc) throw notFound('School not found');
    return { success: true };
  }
};
