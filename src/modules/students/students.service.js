import { createStudent, deleteStudent, updateStudent } from './students.mutations.js';
import { enrollStudent, transferStudent } from './students.enrollment.js';
import { getStudent, listStudents } from './students.queries.js';

export const studentsService = {
  create: createStudent,
  list: listStudents,
  get: getStudent,
  update: updateStudent,
  remove: deleteStudent,
  enroll: enrollStudent,
  transfer: transferStudent
};
