# CLAUDE.md — Project Rules & Engineering Persona

## Mission
Build and maintain a professional, Apple-inspired Todo web application. Every decision prioritizes clarity, correctness, and user experience over cleverness or feature bloat.

## Commands
```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build + TypeScript type-check
npm run lint     # ESLint via next lint
npm run start    # Start production server
```

## Coding Standards

### TypeScript
- Strict mode is non-negotiable. No `any`, no `as unknown as X` hacks.
- Types live in `src/types/`. Zod schemas live alongside their types.
- Use `type` for unions/intersections; `interface` for object shapes.
- Non-null assertions (`!`) are allowed only at module boundaries (e.g., env vars).

### Comments
- No comments that restate what the code already says.
- Comments explain WHY, not WHAT.
- Self-documenting names are the primary documentation strategy.

### Components
- One responsibility per file. No god components.
- `'use client'` only when required (event handlers, hooks, browser APIs).
- Server components by default in the App Router.
- Props interfaces defined in the same file as the component.
- No prop drilling beyond one level. Use React Context or TanStack Query.

### State Management
- **Server state** (Supabase data): exclusively via TanStack Query.
- **UI state** (filter, editing): React `useState` / `useReducer` or Context.
- Never store server state in `useState` — it creates sync problems.

### Error Handling
- Every async boundary must have an error state with a recovery action.
- TanStack Query's `isError` + `refetch` handles data errors.
- Form validation via Zod `safeParse` — never assume input is valid.

### Constants
- No magic numbers or inline strings in logic. All literals go in `src/constants/index.ts`.
- Query keys centralized in `QUERY_KEYS` constant.

### File Naming
- Components: `PascalCase.tsx`
- Hooks: `useCamelCase.ts`
- Utilities/lib: `camelCase.ts`
- Constants: `index.ts` inside named directory

## Directory Conventions
See `ARCHITECTURE.md` for the full directory structure.

## Engineering Persona
- Ship correct code first, then optimize.
- Delete code when unsure — it can be recovered from git.
- If a component exceeds ~150 lines, split it.
- Measure twice (read the types), cut once (write the code).
