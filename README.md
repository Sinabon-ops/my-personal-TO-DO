# My To-Do

A production-ready task and calendar manager built with Next.js 14, Prisma, and PostgreSQL.

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Docker (for local PostgreSQL)

### Installation
```bash
npm install
```

### Environment
Copy `.env.example` to `.env` and provide the required secrets (database URL, NextAuth secret, Google OAuth credentials).

### Database
Start a local PostgreSQL instance via Docker:
```bash
docker compose up -d
```
Run Prisma migrations and seed data:
```bash
npm run prisma:migrate
npm run prisma:seed
```

### Development
```bash
npm run dev
```

### Testing & Quality
```bash
npm run lint
npm run test
```

### Production Build
```bash
npm run build
npm run start
```

## Deployment
Deploy the Next.js app to Vercel and provision a Neon PostgreSQL database. Update the `DATABASE_URL`, `NEXTAUTH_URL`, and OAuth credentials in the Vercel project settings.

## Features
- Google OAuth authentication (NextAuth)
- Custom day/week/month calendar with drag-and-drop and resizing
- Recurring task support (RRULE)
- Task list with filtering and quick actions
- Settings for timezone, work hours, theme, and language
- Dark mode by default with light mode toggle
- RU/EN localization powered by `next-intl`
- TanStack Query for API communication with optimistic updates
- Form validation via Zod and React Hook Form
- Unit tests with Vitest and Testing Library

## Repository Structure
- `src/app` – App Router routes and UI
- `src/lib` – shared libraries (auth, db, i18n, validators)
- `src/components` – reusable UI components and forms
- `src/hooks` – client hooks (React Query)
- `tests` – unit tests
- `prisma` – Prisma schema and seed script

## Deployment Notes
1. Run `npm run prisma:generate` and `npm run prisma:migrate` against the Neon database.
2. Configure OAuth callback URL: `https://<vercel-domain>/api/auth/callback/google`.
3. Set `NEXTAUTH_SECRET` to a secure random value.
4. Update `DEFAULT_TIMEZONE` if needed.
