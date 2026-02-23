# Engineering Decisions (Human Review Notes)

## Why Fastify + Mongo Native Driver
- Fastify gives low overhead for challenge delivery speed.
- Native Mongo driver avoids ORM abstraction cost and keeps control explicit.

## RBAC Scope Model
- `superadmin`: full read/write across all schools.
- `school_admin`: restricted to one `schoolId`.
- Scope checks live in service layer to prevent bypass across routes.

## Validation Strategy
- Zod validates runtime request bodies before service execution.
- Update schemas require at least one field to avoid empty PATCH requests.

## Error Contract
- All domain errors return structured shape:
  - `error` (code)
  - `message` (human text)
  - `details` (optional validation payload)

## Security Defaults
- JWT authentication + role guard.
- Global rate limit and HTTP hardening headers.
- CORS enabled for development/testing convenience.

## Data Integrity
- Unique indexes for:
  - user email
  - school code
  - classroom per school by name
  - student email per school

## Tradeoffs
- Swagger schemas are hand-written for clarity and reviewer usability.
- Tests currently focus on route guards/contracts (not full DB integration).
