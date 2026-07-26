# EduSphere Zimbabwe

An AI-powered educational ecosystem for Zimbabwe — a resource-sharing and
interaction platform where students, teachers, parents and sellers find, share
and interact around curriculum-aligned educational resources (Zimbabwe syllabus
& Heritage-Based Curriculum).

## Monorepo structure

| Path | Description |
| --- | --- |
| [`frontend/`](./frontend) | React 19 + TypeScript + Vite web app (Tailwind v4, Radix/Shadcn, React Router v7, TanStack Query, Zustand) |
| [`backend/`](./backend) | Express 5 + TypeScript REST API with Prisma ORM (PostgreSQL), JWT auth, file uploads |

## Roles

Five roles: **admin, teacher, student, parent, seller**. The platform is a
resource hub / marketplace — not a school-management or classroom system.

## Getting started

### 1. Backend (`backend/`)

```bash
cd backend
cp .env.example .env          # set DATABASE_URL, JWT secrets
npm install
npm run prisma:migrate        # needs a reachable PostgreSQL
npm run prisma:seed           # optional demo users
npm run dev                   # http://localhost:4000
```

API base path: `/api/v1` (health, auth, users, uploads). See
[`backend/README.md`](./backend/README.md).

### 2. Frontend (`frontend/`)

```bash
cd frontend
cp .env.example .env.local    # VITE_API_BASE_URL points at the backend
npm install
npm run dev                   # http://localhost:5173
```

Set `VITE_USE_MOCK_API=false` to use the real backend (default), or `true` to
run against built-in mock data with no backend.

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI, React
  Router v7, TanStack Query, Zustand, React Hook Form + Zod, Framer Motion.
- **Backend:** Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, JWT
  (access + refresh), bcrypt, Multer (file uploads), Zod, Helmet, CORS.

## Status

Active, module-by-module build. Implemented: auth (register/login/refresh/
logout), user profile, and file uploads with curriculum metadata. Frontend is
wired to the backend for authentication.
