import { notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { studentsRepo } from './students.repo.js';
import { assertStudentScope, viewStudent } from './students.helpers.js';

export const listStudents = async (user, schoolId) => {
  // Token drives school scope.
  const sid = schoolId || user.schoolId;
  if (!sid) return (await studentsRepo.find()).map(viewStudent);
  assertStudentScope(user, sid);
  return (await studentsRepo.find({ schoolId: toObjectId(sid, 'schoolId') })).map(viewStudent);
};

export const getStudent = async (user, id) => {
  const doc = await studentsRepo.findById(toObjectId(id));
  if (!doc) throw notFound('Student not found');
  assertStudentScope(user, doc.schoolId.toString());
  return viewStudent(doc);
};
