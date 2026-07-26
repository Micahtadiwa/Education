# EduSphere Backend

API backend for EduSphere Zimbabwe — **Express 5 + TypeScript + Prisma (PostgreSQL)**.

## Stack

- **Runtime:** Node.js ≥ 20, TypeScript 5
- **Framework:** Express 5
- **ORM:** Prisma 6 → PostgreSQL
- **Validation:** Zod (env + request bodies)
- **Auth (ready to wire):** `jsonwebtoken`, `bcryptjs`
- **Security/logging:** helmet, cors, morgan
- **Dev runner:** `tsx watch` (no build step in dev)

## Getting started

```bash
cd backend
cp .env.example .env         # then edit DATABASE_URL / JWT_SECRET
npm install
npm run prisma:generate      # generate the Prisma client
npm run prisma:migrate       # create the DB schema (needs Postgres running)
npm run prisma:seed          # optional: demo users
npm run dev                  # http://localhost:4000
```

> A local PostgreSQL instance must be reachable at the `DATABASE_URL` in `.env`
> before running migrations or the `/api/v1/health/ready` probe.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start dev server with hot reload (tsx watch) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server (`dist/index.js`) |
| `npm run typecheck` | Type-check without emitting |
| `npm run prisma:generate` | Regenerate Prisma client |
| `npm run prisma:migrate` | Create/apply a dev migration |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run prisma:seed` | Seed demo users |

## Structure

```
backend/
  prisma/
    schema.prisma        # User model + UserRole enum (5 roles)
    seed.ts              # demo accounts (admin/teacher/student/parent/seller)
  src/
    config/
      env.ts             # Zod-validated environment config
      prisma.ts          # shared PrismaClient (singleton)
    middleware/
      errorHandler.ts    # 404 + central error handler (Zod/Prisma aware)
    routes/
      index.ts           # root API router (mount feature routers here)
      health.route.ts    # /health (liveness) + /health/ready (DB readiness)
    utils/
      ApiError.ts        # HTTP-aware error class
    app.ts               # Express app factory (middleware + routes)
    index.ts             # bootstrap + graceful shutdown
```

## API

Base path: `/api/v1`

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Service info |
| GET | `/api/v1/health` | Liveness probe |
| GET | `/api/v1/health/ready` | Readiness (checks DB) |

Feature modules (auth, users, resources, …) are mounted in `src/routes/index.ts`
as they are built, mirroring the frontend service layer.

## Notes

- **Relative imports only** (no `@/` path alias) — Node/tsx don't rewrite path
  aliases at runtime the way Vite does on the frontend.
- Versions pinned to stable lines on purpose: **Prisma 6** (v7 mandates driver
  adapters + `prisma.config.ts`) and **TypeScript 5** (v7 removed `baseUrl` /
  `node` module resolution). Same rationale as the frontend's Vite 8→7 pin.
