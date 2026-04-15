# Fresh Fruit

Next.js App Router project migrated toward the TypeScript structure required by the subproject brief.

## Structure

- `src/app` for routing, layouts, API routes, auth, dashboard, and products
- `src/components` for shared UI
- `src/features` for feature modules
- `src/hooks`, `src/lib`, `src/services`, `src/store`, `src/types`, `src/utils`
- `docs` for ERD, API spec, and sprint reports

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Notes

- The current app is a TypeScript skeleton with the existing landing page preserved.
- Auth, dashboard, API, and shared state are scaffolded and ready for feature work.
- Add `.env.local` based on `.env.example` before running anything that depends on environment values.
