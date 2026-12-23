# WeWatch

Find movies, build watchlists and vote on what to watch as a group.
Rails 8.1 JSON API at the root, React + TypeScript SPA in `frontend/`.
PostgreSQL also backs jobs, cache and Action Cable (no Redis).

## Commands

- `bin/setup --skip-server`: install gems, start Postgres, prepare the database
- `bin/dev`: Postgres and Rails on :3000. Vite runs separately: `cd frontend && npm run dev`
- `bin/rails test test/models/movie_test.rb:12`: run one test
- `bin/ci`: all backend checks
- In `frontend/`: `npm run lint`, `npm run format:check`, `npm run build` (not part of `bin/ci`)

Pushing to `main` deploys to production.
Keep the Node version in sync across `mise.toml`, `Dockerfile` and `.github/workflows/ci.yml`,
and the Ruby version across `.ruby-version` and `Dockerfile`.

## Backend

- Endpoints require a session unless they call `allow_unauthenticated_access`.
- Load user-owned records through `policy_scope`, so other users' records return 404.
  Keep the `verify_authorized` / `verify_policy_scoped` callbacks.
- Render JSON with Jbuilder, in snake_case. Request params are flat, not nested under a model key.
- Validation errors: 422 with `{ errors: record.errors.to_hash(true) }`.
  Other errors with a message: `{ error: "..." }`.
- All TMDB requests go through `Tmdb::Client`, which handles caching and retries.
- A movie matches a tag if it has any of the tag's TMDB keywords, and must match every selected tag.
  TMDB can't mix AND and OR, so `Tmdb::Client` runs a query per keyword combination and merges the pages.
- Minitest with fixtures. Stub TMDB with WebMock; tests never call the real API.
- Use parentheses on regular method calls with arguments. Omit them on DSL-style and no-argument calls.

## Frontend

- Make requests through `src/lib/api.ts`. It converts between snake_case and camelCase and handles CSRF.
- TanStack Query options live in `src/queries/`; hooks in `src/hooks/` wrap them.
- Protect routes with the middleware in `src/router/middleware/`.
- `/` is the home page for everyone. Watchlists live at `/lists` and `/lists/:id`.
- Discover filters live in the URL search params, not component state.
- shadcn/ui is built on Base UI, not Radix: use the `render` prop, not `asChild`.
- Dark theme only. Design for mobile first.

## Vocabulary

- **Party**: the live room people join. **Participant**: someone in it, including the host.
- **Poll**: one decision inside a party. Use "vote" only as a verb.
- **Watchlist**: a `MovieList` in UI copy. Code, routes and the API keep "list".
- **Tag**: a curated theme with our own label, built on one or more TMDB keywords.
  Code, routes and the API say "tag"; only the `Tmdb` module says "keyword".
- **Discover preset**: a home page row, meaning a title plus Discover filters. Defined in `DiscoverPresets`.
- Parties and polls aren't built yet.
