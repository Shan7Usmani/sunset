# Sunset

Internal service/tool deprecation and migration tracker.

## What it does
- Catalog services with owner, team, lifecycle status (active/deprecated/sunset), sunset date, replacement, and migration doc.
- Track dependencies between services to see what breaks when something sunsets.
- Dashboard highlights upcoming sunsets, high-impact deprecations, and orphaned owners.

## Stack
- Next.js 14 (App Router) + TypeScript
- Prisma + SQLite
- No external UI/auth dependencies

## Run locally
```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```
Open http://localhost:3000

## Environment
Copy `.env.example` to `.env` (default uses local SQLite file `prisma/dev.db`).

## Notes
- This build uses SQLite for simple local/self-hosted use. For Vercel/serverless production, switch Prisma datasource to a hosted database (Postgres/Neon/Turso) and set `DATABASE_URL`.
