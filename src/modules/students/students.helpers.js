import { forbidden } from '../../common/http-error.js';
import { ROLES } from '../../config/constants.js';

export const viewStudent = (d) => ({
  id: d._id.toString(), schoolId: d.schoolId.toString(), classroomId: d.classroomId?.toString(),
  firstName: d.firstName, lastName: d.lastName, email: d.email, status: d.status,
  createdAt: d.createdAt, updatedAt: d.updatedAt
});

export const assertStudentScope = (user, schoolId) => {
  // Block foreign school access.
  if (user.role === ROLES.SCHOOL_ADMIN && user.schoolId !== schoolId) throw forbidden();
};
