# idm-service (NestJS + Prisma)

Implements:
- Users feature with Prisma
- `@Title()` decorator to set response title from controller methods
- Standard response wrapper (code, title, message, data, traced_id)
- Search criteria `search=` with operators: `eq`, `cn` (contains), `bw` (date between dd-MMM-yyyy)
- Pagination via `pageSize` and `pageNumber`

## Endpoints
- `GET /users?pageSize=50&pageNumber=0`
- `GET /users?pageSize=50&pageNumber=0&search=name__cn:dara`
- `GET /users?pageSize=50&pageNumber=0&search=created_at__bw:01-Sep-2025,10-Sep-2025`
- `GET /users?pageSize=50&pageNumber=0&search=q__cn:dara` (uses qKeys: username, fullName)
- `GET /users/:id`
- `POST /users`
- `PUT /users/:id`

## Quick start

```bash
npm i
npx prisma generate
# configure DATABASE_URL env var (e.g. file:./dev.db for SQLite)
npx prisma migrate dev --name init
npm run start:dev
```

## Response Example

```json
{
  "code": "S-0001",
  "title": "Get user listing",
  "message": "Succeeded",
  "data": {
    "page": { "pageSize": 50, "pageNumber": 0, "totalPages": 1, "totalElements": 0 },
    "content": []
  },
  "traced_id": "idm-service:..."
}
```
