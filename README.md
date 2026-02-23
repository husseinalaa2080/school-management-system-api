# School Management System API

Modular REST API for schools, classrooms, and students with JWT auth and RBAC.

## Tech Stack
- Runtime: `Node.js 20+` (ES Modules)
- Framework: `Fastify`
- Database: `MongoDB` (`mongodb` native driver)
- Auth/Security: `@fastify/jwt`, `argon2`, `helmet`, `rate-limit`, `cors`
- Validation: `zod`
- Docs: `@fastify/swagger`, `@fastify/swagger-ui`
- Testing: `node:test`

## RBAC Roles
- `superadmin`: full system access
- `school_admin`: access only to assigned school resources

## Project Structure
- `src/config`: env + constants
- `src/plugins`: auth/security/docs/errors
- `src/db`: Mongo connection + indexes
- `src/modules/*`: `routes + schemas + service + repo + docs`
- `test`: route behavior tests
- `docs`: API/schema/deployment/submission notes

## Prerequisites
1. `Node.js 20+`
2. `npm`
3. Running `MongoDB` instance

Default local DB:
- `mongodb://127.0.0.1:27017`

## Setup
```bash
cd <project-folder>
cp .env.example .env
```

Update `.env` (minimum):
- `JWT_SECRET`
- `SUPERADMIN_EMAIL`
- `SUPERADMIN_PASSWORD`
- `MONGO_URI`

Install and verify:
```bash
npm install
npm test
```

## Run
Development:
```bash
npm run dev
```

Standard runtime:
```bash
npm start
```

## Health and Docs
- Health: `GET http://127.0.0.1:3000/health`
- Swagger UI: `http://127.0.0.1:3000/docs`

Expected health response:
```json
{"status":"ok"}
```

## Swagger Auth Flow
1. Call `POST /auth/login` with superadmin credentials.
2. Copy `accessToken`.
3. Click `Authorize` and paste:
```text
Bearer <accessToken>
```

## Main Endpoints
Auth:
- `POST /auth/login`
- `GET /auth/me`
- `POST/GET/PATCH/DELETE /auth/school-admins` (superadmin)

Schools:
- `GET/POST /schools`
- `GET/PATCH/DELETE /schools/:id`

Classrooms:
- `GET/POST /classrooms`
- `GET/PATCH/DELETE /classrooms/:id`

Students:
- `GET/POST /students`
- `GET/PATCH/DELETE /students/:id`
- `POST /students/:id/enroll`
- `POST /students/:id/transfer`

## Error Model
Common statuses: `400`, `401`, `403`, `404`, `409`

```json
{
  "error": "error_code",
  "message": "human readable message",
  "details": {}
}
```

## Additional Docs
- `docs/api.md`
- `docs/schema.md`
- `docs/test-cases-results.md`
- `docs/engineering-decisions.md`
- `docs/deployment.md`
- `docs/submission.md`

## Troubleshooting
- `ECONNREFUSED 127.0.0.1:27017`: MongoDB is down.
  - Fix: `brew services start mongodb-community@8.0`
- `401 Unauthorized`: invalid/missing token.
  - Fix: login again and set `Bearer <token>`.
- `403 Forbidden`: role or school scope mismatch.
- Swagger not updated: hard refresh (`Cmd + Shift + R`) or restart server.
