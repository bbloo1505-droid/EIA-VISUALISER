# Digital EIA — Phase 1 foundation

Interactive environmental reporting workspace. This repository currently implements **Phase 1 only**: Supabase auth, organisations, projects, and RLS.

## Prerequisites

- Node.js 20+
- A [Supabase](https://supabase.com) project

## Database

1. In Supabase **SQL Editor**, run the migration file:

   `supabase/migrations/0001_foundation.sql`

2. Confirm extensions **pgcrypto** and **postgis** are enabled (the migration enables them).

## Environment

1. Copy `.env.example` to `.env.local`.
2. Set:
   - `NEXT_PUBLIC_SUPABASE_URL` — Project Settings → API
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Project Settings → API (anon public)

For local sign-up testing, disable **email confirmations** under Authentication → Providers → Email if you want immediate sessions after signup.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Deploy (Vercel)

Add the same two `NEXT_PUBLIC_*` variables in the Vercel project settings.
