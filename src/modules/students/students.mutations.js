import { conflict, notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { studentsRepo } from './students.repo.js';
import { assertStudentScope, viewStudent } from './students.helpers.js';

export const createStudent = async (user, data) => {
  // No cross-school student writes.
  assertStudentScope(user, data.schoolId);
  const schoolId = toObjectId(data.schoolId, 'schoolId');
  if ((await studentsRepo.find({ schoolId, email: data.email })).length) throw conflict('Student email exists');
  const classroomId = data.classroomId ? toObjectId(data.classroomId, 'classroomId') : undefined;
  const now = new Date();
  const { insertedId } = await studentsRepo.insert({ ...data, schoolId, classroomId, createdAt: now, updatedAt: now });
  return viewStudent(await studentsRepo.findById(insertedId));
};

export const updateStudent = async (user, id, data) => {
  // Patch against current state.
  const curr = await studentsRepo.findById(toObjectId(id));
  if (!curr) throw notFound('Student not found');
  assertStudentScope(user, curr.schoolId.toString());
  const patch = { ...data, classroomId: data.classroomId ? toObjectId(data.classroomId, 'classroomId') : curr.classroomId, updatedAt: new Date() };
  return viewStudent(await studentsRepo.updateById(curr._id, patch));
};

export const deleteStudent = async (user, id) => {
  const curr = await studentsRepo.findById(toObjectId(id));
  if (!curr) throw notFound('Student not found');
  assertStudentScope(user, curr.schoolId.toString());
  await studentsRepo.deleteById(curr._id);
  return { success: true };
};
