# Investment Research Copilot

Private investment research dashboard for turning raw ideas into structured research cases, evidence trackers, catalyst calendars, watchlist items, and transparent scores.

This is research assistance only. It is not financial advice, does not place trades, and does not implement brokerage integration, X account monitoring, or autonomous idea discovery.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS with local shadcn-style components
- Recharts
- Drizzle schema and Postgres migration for Supabase
- Local JSON persistence for runnable Phase 1 demo
- Vitest

## What Works in Phase 1

- Demo private sign-in shell
- Dashboard KPI cards and charts
- Manual idea create, edit, delete, and detail pages
- Idea memo editing
- Manual evidence CRUD
- Manual catalyst CRUD
- Manual watchlist management
- Document metadata registry
- CSV idea export
- Markdown memo export
- Seed data inspired by the provided workbook
- Postgres schema/migration ready for Supabase

## Local Setup

```bash
pnpm install
pnpm seed
pnpm dev
```

Open `http://localhost:3000`, sign in with the demo button, and use the app.

The local demo store is written to `data/store.json`. Delete that file or run `pnpm seed` to reset sample data.

## Environment Variables

Copy `.env.example` to `.env.local` and fill values as needed.

Required for the local demo:

- None

Required for Supabase/Postgres deployment:

- `DATABASE_URL`
- `DIRECT_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Reserved for Phase 2 AI research:

- `OPENAI_API_KEY`
- `OPENAI_RESEARCH_MODEL`
- `OPENAI_FAST_MODEL`

## Database

The Postgres schema lives in:

- `lib/db/schema.ts`
- `lib/db/migrations/0000_initial.sql`

Apply the SQL migration to Supabase Postgres, or use Drizzle once credentials are configured:

```bash
pnpm db:generate
pnpm db:migrate
```

Phase 1 uses a typed repository over local JSON so the app is runnable without cloud credentials. The schema and migration are included so the same model can be moved to Supabase in the next persistence pass.

## Scripts

```bash
pnpm dev      # start the Next.js dev server
pnpm build    # production build
pnpm lint     # eslint
pnpm test     # vitest tests
pnpm seed     # reset local demo data
```

## AI Integration Notes

AI research runs are intentionally not implemented in Phase 1. The route `POST /api/ideas/[id]/research` returns `501` until Phase 2.

Phase 2 should add:

- Server-side OpenAI calls only
- Zod validation for structured research JSON
- Research run history persistence
- Claim, evidence, catalyst, memo, and score population from validated output
- Failure persistence and retry states

## MVP Limitations

- Auth is a local demo cookie, not production Supabase Auth yet.
- Binary document upload is not connected to Supabase Storage yet.
- Market data fields are manual placeholders.
- AI research, X monitoring, and autonomous idea discovery are intentionally deferred.

## Future Roadmap

1. Supabase Auth and repository-backed Postgres CRUD.
2. AI research runs with Zod validation and run history.
3. Human score override workflow and evidence review decisions.
4. File upload, extracted text, and document search.
5. Market data integration.
6. Manual X post URL ingestion, then later X account monitoring.
