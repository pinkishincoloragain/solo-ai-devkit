# web

Frontend — Vite + React + TypeScript.

## Run

```bash
pnpm dev
```

Open http://localhost:5173

## Structure

```
src/
├── pages/         # route components
├── components/    # reusable UI
├── hooks/         # custom hooks
├── lib/           # API client, utils
├── store/         # zustand stores
└── App.tsx
```

## Conventions

- All API calls go through `src/lib/api.ts` (typed via `@<PROJECT_NAME>/shared-types`)
- State: zustand for client state, react-query for server state
- Forms: react-hook-form + zod schemas
- Styling: Tailwind (if configured) or CSS modules
