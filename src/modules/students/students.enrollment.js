import { notFound } from '../../common/http-error.js';
import { toObjectId } from '../../common/object-id.js';
import { classroomsRepo } from '../classrooms/classrooms.repo.js';
import { studentsRepo } from './students.repo.js';
import { assertStudentScope, viewStudent } from './students.helpers.js';

export const enrollStudent = async (user, id, classroomId) => {
  const student = await studentsRepo.findById(toObjectId(id));
  if (!student) throw notFound('Student not found');
  assertStudentScope(user, student.schoolId.toString());
  const classroom = await classroomsRepo.findById(toObjectId(classroomId, 'classroomId'));
  // Enroll inside same school.
  if (!classroom || classroom.schoolId.toString() !== student.schoolId.toString()) throw notFound('Classroom not found in student school');
  return viewStudent(await studentsRepo.updateById(student._id, { classroomId: classroom._id, status: 'enrolled', updatedAt: new Date() }));
};

export const transferStudent = async (user, id, toClassroomId) => {
  // Transfer inside same school.
  const student = await studentsRepo.findById(toObjectId(id));
  if (!student) throw notFound('Student not found');
  assertStudentScope(user, student.schoolId.toString());
  const classroom = await classroomsRepo.findById(toObjectId(toClassroomId, 'toClassroomId'));
  if (!classroom || classroom.schoolId.toString() !== student.schoolId.toString()) throw notFound('Target classroom not found in student school');
  return viewStudent(await studentsRepo.updateById(student._id, { classroomId: classroom._id, status: 'transferred', updatedAt: new Date() }));
};
