# HUNAR BRIDGE — Frontend

Complete React + Vite + Tailwind CSS + Framer Motion frontend for **Hunar Bridge**, connecting Pakistani university students with industry through real projects, mentoring, and verified proof of work.

## Architecture Notes
- **Backend**: Separate Python Flask REST API (`VITE_API_BASE_URL=http://localhost:5000/api`).
- **Database**: Microsoft SQL Server (managed via SSMS) — never accessed directly from the frontend.
- **Auth**: Cookie/session-ready Axios client (`withCredentials: true`) with role-based route protection (`ProtectedRoute` & `RoleGuard`). Backend permissions remain authoritative.
- **AI**: All AI endpoints (`/ai/skill-gap`, `/ai/chat`) proxy through Flask; no API keys exist in frontend code.

## Setup & Run
```bash
npm install
cp .env.example .env
npm run dev
```

## Build & Preview
```bash
npm run build
npm run preview
```

## Testing Checklist
1. Verify public routes (`/`, `/about`, `/projects`, `/projects/:id`, `/contact`).
2. Test authentication flows (`/login`, `/register`, `/forgot-password`, `/reset-password/:token`, `/verify-email/:token`).
3. Confirm role-based g
uards redirect unauthorized users to `/unauthorized`.
4. Exercise Student, Company, Mentor, and Admin dashboards against live Flask REST endpoints.
