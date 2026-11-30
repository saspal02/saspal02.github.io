# Project

Astro 7, TypeScript strict, npm.

## Commands

```sh
npm install
npm run dev          # local dev server
npm run build        # astro check + production build
npm run lint:fix     # lint with autofix
npm run format       # format with Prettier
npm run typecheck    # tsc --noEmit
npm run check        # astro check
```

## Conventions

- Static by default. Hydrate islands with `client:*` only when interaction requires it.
- Content collections live in `src/data/` with schemas in `src/content.config.ts`.
- Style with Tailwind utilities inline. Extract to a component when used 3+ times.
- Server-rendered by default. Mark client islands explicitly and minimally.
- Validate every external input (forms, params, env vars) with zod at the boundary.
- No new `any` types.

## Don't

- Add a dependency without checking `package.json` for an existing equivalent.
- Write tests that hit the network. Mock at the fetch boundary.
- Leave `console.log` in committed code. Use the logger.

## When unsure

Ask. A 30-second clarifying question is cheaper than a 30-minute revert.

## Commit and Pull Request Guidelines

### Commit Messages
- **Format**: `type(scope): description`
- **Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`
- **Examples**:
  - `feat(auth): add JWT token refresh functionality`
  - `fix(api): handle null pointer in message service`
  - `test(ui): add component tests for login form`

### Pull Requests
- **Branch naming**: `feature/description`, `fix/issue-number-description`
- **Title**: Clear, concise description of changes
- **Description**: Include what was changed and why
- **Testing**: Ensure all tests pass, coverage meets requirements
- **Code review**: Address all reviewer feedback
