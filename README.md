# MusicFactory AI

Personal internal automation tool to mass-produce AI music videos for YouTube channels.

## Monorepo structure

- `apps/frontend` — Next.js + TailwindCSS UI
- `apps/backend` — Express API + PostgreSQL + Redis queue producer
- `workers/renderer` — BullMQ worker that runs FFmpeg render jobs
- `database/schema.sql` — PostgreSQL schema

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env files and configure values:
   ```bash
   cp apps/backend/.env.example apps/backend/.env
   cp apps/frontend/.env.example apps/frontend/.env.local
   cp workers/renderer/.env.example workers/renderer/.env
   ```
3. Run PostgreSQL and Redis.
4. Apply DB schema:
   ```bash
   psql "$DATABASE_URL" -f database/schema.sql
   ```
5. Start services:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   npm run dev:worker
   ```

## API endpoints

- `POST /api/projects`
- `POST /api/prompts/generate`
- `POST /api/music/generate`
- `POST /api/visual/generate`
- `POST /api/video/render`

## Notes

- AI generator integrations are encapsulated in service modules and currently include deterministic mock output with extension points for real provider keys.
- YouTube upload flow currently prepares metadata and file references for manual upload.
