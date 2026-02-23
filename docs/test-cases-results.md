# Test Cases and Results

## Automated Test Files
- `/test/health.test.js`
- `/test/auth.routes.test.js`
- `/test/schools.routes.test.js`
- `/test/classrooms.routes.test.js`
- `/test/students.routes.test.js`

## Covered Cases
1. Health endpoint returns `200`.
2. Login endpoint delegates and returns token.
3. School-admin listing allowed for superadmin.
4. School-admin listing forbidden for school_admin.
5. School creation allowed for superadmin.
6. School creation forbidden for school_admin.
7. Classroom creation allowed for school_admin.
8. Classroom creation forbidden for unknown role.
9. Student creation allowed for school_admin.
10. Student enroll forbidden for unknown role.

## Run Commands
- `npm install`
- `npm test`

## Expected Result
- All tests pass (`10/10`).

## Current Environment Result
- Executed locally on **February 22, 2026** after dependency installation.
- Result: `10 passed / 0 failed`.
- Command used: `npm test`.

## Manual Regression Checklist
- Superadmin can CRUD schools.
- Superadmin can create/update/delete school_admin accounts.
- School admin cannot access other schools' resources.
- Validation errors return `400` with details.
- Unauthorized calls return `401`, forbidden role returns `403`.
