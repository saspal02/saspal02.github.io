# Project

Astro 5, TypeScript strict, npm.

## Commands

```sh
npm install
npm dev          # local dev server
npm build        # production build
npm lint --fix  # lint with autofix
npm typecheck   # tsc --noEmit
```

## Conventions

- Static by default. Hydrate islands with `client:*` only when interaction requires it.
- Content collections live in `src/content/` with zod schemas in `src/content/config.ts`.
- Style with Tailwind utilities inline. Extract to a component when used 3+ times.
- Server-rendered by default. Mark client islands explicitly and minimally.
- Validate every external input (forms, params, env vars) with zod at the boundary.
- No new `any` types. Existing ones are tracked in `TODO-types.md`.

## Don't

- Add a dependency without checking `package.json` for an existing equivalent.
- Write tests that hit the network. Mock at the fetch boundary.
- Leave `console.log` in committed code. Use the logger.

## When unsure

Ask. A 30-second clarifying question is cheaper than a 30-minute revert.
