# Database Schema (MongoDB)

## users
- `_id` ObjectId
- `email` string (unique)
- `passwordHash` string
- `role` enum: `superadmin | school_admin`
- `schoolId` ObjectId (required for school_admin)
- `createdAt`, `updatedAt`

## schools
- `_id` ObjectId
- `name`, `code` (unique), `address`
- `metadata` object
- `createdAt`, `updatedAt`

## classrooms
- `_id` ObjectId
- `schoolId` ObjectId (ref schools)
- `name`, `level`, `capacity`, `resources[]`
- `createdAt`, `updatedAt`
- unique index: `{ schoolId, name }`

## students
- `_id` ObjectId
- `schoolId` ObjectId (ref schools)
- `classroomId` ObjectId (ref classrooms)
- `firstName`, `lastName`, `email`, `status`
- `createdAt`, `updatedAt`
- unique index: `{ schoolId, email }`
