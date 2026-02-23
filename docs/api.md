# API Contract Summary

Base URL: `http://localhost:3000`
Auth header: `Authorization: Bearer <JWT>`

## Auth
- `POST /auth/login` body: `{ email, password }` -> `{ accessToken }`
- `GET /auth/me` -> JWT payload
- `POST /auth/school-admins` (superadmin) body: `{ email, password, schoolId }`
- `GET /auth/school-admins` (superadmin)
- `PATCH /auth/school-admins/:id` (superadmin)
- `DELETE /auth/school-admins/:id` (superadmin)

## Schools
- `GET /schools` (superadmin: all, school_admin: own)
- `GET /schools/:id`
- `POST /schools` (superadmin)
- `PATCH /schools/:id` (superadmin)
- `DELETE /schools/:id` (superadmin)

## Classrooms
- access: `superadmin` or `school_admin`
- `GET /classrooms?schoolId=<id>`
- `GET /classrooms/:id`
- `POST /classrooms` body: `{ schoolId, name, level, capacity, resources[] }`
- `PATCH /classrooms/:id`
- `DELETE /classrooms/:id`

## Students
- access: `superadmin` or `school_admin`
- `GET /students?schoolId=<id>`
- `GET /students/:id`
- `POST /students` body: `{ schoolId, classroomId?, firstName, lastName, email, status? }`
- `PATCH /students/:id`
- `DELETE /students/:id`
- `POST /students/:id/enroll` body: `{ classroomId }`
- `POST /students/:id/transfer` body: `{ toClassroomId }`

## Error Shape
`{ "error": "code", "message": "text", "details": {} }`

## Status Codes
- `200/201` success
- `400` validation error
- `401` authentication failure
- `403` RBAC/scope failure
- `404` resource not found
- `409` unique constraint conflict
