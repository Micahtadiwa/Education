# EduSphere Zimbabwe — Frontend

> **Learn. Teach. Collaborate. Grow.**
> A production-ready frontend for an AI-powered educational ecosystem.

Built with React 19 + TypeScript + Vite, a Tailwind v4 design system (Shadcn-style
primitives), role-based routing, and a typed service layer that runs on mock data today
and swaps to a NestJS backend later.

---

## Tech stack

| Concern            | Choice                                             |
| ------------------ | -------------------------------------------------- |
| Framework          | React 19 + TypeScript                              |
| Build tool         | Vite 7                                             |
| Styling            | Tailwind CSS v4 (CSS-first `@theme`)               |
| Components         | Shadcn-style primitives on Radix UI                |
| Routing            | React Router v7 (data router, lazy + code-split)   |
| Server state       | TanStack Query                                     |
| Client state       | Zustand (auth, theme, UI) with persistence         |
| Forms & validation | React Hook Form + Zod                              |
| Animation          | Framer Motion                                      |
| Charts             | Chart.js + react-chartjs-2                          |
| Realtime           | Socket.IO client                                   |
| Icons              | lucide-react + react-icons                         |
| Toasts             | Sonner                                             |

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — mock API works out of the box
npm run dev                  # http://localhost:5173
```

### Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check (`tsc -b`) then production build
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint
- `npm run type-check` — type-check without emitting

### Demo accounts (mock mode)

`VITE_USE_MOCK_API` defaults to `true`, so the app is fully functional with no backend.
Sign in with any password using one of:

`teacher@` · `student@` · `parent@` · `school@` · `admin@` · `publisher@` · `seller@`
`edusphere.co.zw`

Each role lands on its own dashboard with role-specific navigation.

## Architecture

```
src/
├── api/           # Axios instance + interceptors (auth, 401 handling)
├── assets/        # Static assets
├── components/
│   ├── ui/        # Shadcn-style primitives (button, card, input, …)
│   ├── common/    # Cross-cutting UI (Logo, ThemeToggle, StatCard, …)
│   └── layout/    # Sidebar, Topbar, MobileNav, Footer, Breadcrumbs, …
├── constants/     # app config, routes, roles, role-based navigation
├── hooks/         # Reusable hooks (use-auth, …)
├── layouts/       # PublicLayout, AuthLayout, DashboardLayout
├── lib/           # utils (cn, formatters), query-client, zod schemas
├── pages/         # Route pages (public, auth, dashboard), lazy-loaded
├── providers/     # AppProviders (Query, Theme, Toaster, ErrorBoundary)
├── routes/        # router.tsx + guards (ProtectedRoute, PublicOnlyRoute)
├── services/      # Typed service layer + `mock/` data
├── store/         # Zustand stores (auth, theme, ui)
└── types/         # Shared TypeScript types
```

### Roles

Administrator · School Administrator · Teacher · Student · Parent · Publisher ·
Marketplace Seller. Navigation and routes are gated per role (`ROLE_NAVIGATION`,
`ProtectedRoute`).

### Backend integration

Set the following in `.env.local` and flip `VITE_USE_MOCK_API="false"`:

```
VITE_API_BASE_URL="http://localhost:3000/api"
VITE_SOCKET_URL="http://localhost:3000"
```

Every `services/*.service.ts` branches on `USE_MOCK_API`, so switching to the real
NestJS API is a per-service change with no UI rewrites.

## Build roadmap (modular delivery)

- [x] **Module 1 — Architecture:** stack, theme, routing, guards, layouts, stores,
      mock API layer, auth flow, landing page, role dashboards.
- [ ] Module 2 — Authentication (email verification, 2FA, reset, profile setup)
- [ ] Module 3 — Landing / marketing pages (features, pricing, blog, FAQs, contact)
- [ ] Module 4 — AI Assistant (chat UI, streaming, history) + AI Generator
- [ ] Module 5 — Resource Library + Marketplace + Seller dashboard
- [ ] Module 6 — Online Classroom (live lessons, whiteboard, polls)
- [ ] Module 7 — Social network + Messaging (Socket.IO)
- [ ] Module 8 — Calendar, Notifications, Analytics
- [ ] Module 9 — Role feature pages (classes, assignments, attendance, finance, …)
- [ ] Module 10 — Polish + full NestJS backend wiring

Feature routes that aren't built yet render a titled placeholder, so every sidebar
link is navigable during incremental delivery.

## Notes for this environment

- The project lives under a OneDrive path containing spaces. Keep a single Vite config
  file (`vite.config.ts`); a leftover `vite.config.js` will shadow it and silently drop
  the `@/` path alias.
