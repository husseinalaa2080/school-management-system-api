import { conflict, forbidden, notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { ROLES } from '../../config/constants.js';
import { classroomsRepo } from './classrooms.repo.js';

const view = (d) => ({ id: d._id.toString(), schoolId: d.schoolId.toString(), name: d.name, level: d.level, capacity: d.capacity, resources: d.resources, createdAt: d.createdAt, updatedAt: d.updatedAt });
// Ownership checks live here.
const assertScope = (user, schoolId) => { if (user.role === ROLES.SCHOOL_ADMIN && user.schoolId !== schoolId) throw forbidden(); };

export const classroomsService = {
  async create(user, data) {
    // Reject foreign school writes.
    assertScope(user, data.schoolId);
    const schoolId = toObjectId(data.schoolId, 'schoolId');
    if ((await classroomsRepo.find({ schoolId, name: data.name })).length) throw conflict('Classroom already exists');
    const now = new Date();
    const { insertedId } = await classroomsRepo.insert({ ...data, schoolId, createdAt: now, updatedAt: now });
    return view(await classroomsRepo.findById(insertedId));
  },

  async list(user, schoolId) {
    const sid = schoolId || user.schoolId;
    if (!sid) return (await classroomsRepo.find()).map(view);
    assertScope(user, sid);
    return (await classroomsRepo.find({ schoolId: toObjectId(sid, 'schoolId') })).map(view);
  },

  async get(user, id) {
    const doc = await classroomsRepo.findById(toObjectId(id));
    if (!doc) throw notFound('Classroom not found');
    assertScope(user, doc.schoolId.toString());
    return view(doc);
  },

  async update(user, id, data) {
    const curr = await classroomsRepo.findById(toObjectId(id));
    if (!curr) throw notFound('Classroom not found');
    assertScope(user, curr.schoolId.toString());
    return view(await classroomsRepo.updateById(curr._id, { ...data, updatedAt: new Date() }));
  },

  async remove(user, id) {
    const curr = await classroomsRepo.findById(toObjectId(id));
    if (!curr) throw notFound('Classroom not found');
    assertScope(user, curr.schoolId.toString());
    await classroomsRepo.deleteById(curr._id);
    return { success: true };
  }
};
