# Test Plan

## Functional
- Auth login success/failure
- RBAC enforcement per role
- Schools CRUD by superadmin
- Classrooms and students scoped by school
- Student enroll and transfer validation

## Security
- Invalid JWT rejected (401)
- Forbidden cross-school access (403)
- Rate limit active under abuse
- Input validation returns 400

## API Quality
- Consistent error shape
- Correct HTTP status codes
- RESTful path and method usage

## Performance Baseline
- Fastify setup with low overhead
- Indexed high-frequency query fields
- Minimal ORM overhead (native Mongo driver)
