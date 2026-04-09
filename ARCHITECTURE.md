# ARCHITECTURE.md — System Design & Directory Structure

## Overview

A **mobile-first single-page application** with a clear separation between:
- **Data layer**: Supabase (PostgreSQL) accessed via `@supabase/supabase-js`
- **Server state**: TanStack Query (cache, sync, optimistic updates)
- **UI layer**: React components via Next.js App Router

## Directory Structure

```
src/
├── app/                          # Next.js App Router
│   ├── globals.css               # Tailwind directives + CSS design tokens
│   ├── layout.tsx                # Root layout: fonts, providers, metadata
│   ├── page.tsx                  # Home page (TodoApp entry point)
│   ├── providers.tsx             # Client-side provider tree (QueryClient)
│   └── error.tsx                 # Global error boundary (Next.js convention)
│
├── components/
│   ├── todo/                     # Domain components
│   │   ├── TodoInput.tsx         # Add new todo form
│   │   ├── TodoFilter.tsx        # All/Active/Completed filter pills
│   │   ├── TodoItem.tsx          # Single todo row (checkbox, edit, delete)
│   │   ├── TodoList.tsx          # Rendered list + loading/error/empty states
│   │   ├── TodoEmpty.tsx         # Context-aware empty state message
│   │   └── TodoStats.tsx         # "X items left" + "Clear completed"
│   └── ui/                       # Primitive UI components (design system)
│       ├── Checkbox.tsx          # Radix UI Checkbox wrapper
│       └── Skeleton.tsx          # Loading placeholder
│
├── contexts/
│   └── FilterContext.tsx          # Filter state: { filter, setFilter }
│
├── hooks/
│   ├── useTodos.ts               # Query: fetch all todos
│   └── useTodoMutations.ts       # Mutations: create, toggle, update, delete, clear
│
├── lib/
│   ├── supabase/
│   │   └── client.ts             # Typed Supabase browser client (singleton)
│   └── utils.ts                  # cn() — clsx + tailwind-merge
│
├── types/
│   └── todo.ts                   # Todo, FilterOption types + Zod schemas
│
└── constants/
    └── index.ts                  # QUERY_KEYS, FILTER_OPTIONS, TODO_MAX_LENGTH
```

## Data Flow

```
User Interaction
      │
      ▼
  React Component
      │
      ├─── Read ──► useTodos() ──► TanStack Query Cache ──► Supabase SELECT
      │
      └─── Write ─► useTodoMutations() ──► Optimistic Update (cache)
                          │                       │
                          │                       └─► UI updates instantly
                          │
                          └─► Supabase INSERT/UPDATE/DELETE
                                    │
                                    ├─ Success ──► Invalidate cache → refetch
                                    └─ Failure ──► Rollback optimistic update
```

## Supabase Schema

Table: `todos`
| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `UUID` | PK, `gen_random_uuid()` |
| `title` | `TEXT` | NOT NULL, length 1–500 |
| `completed` | `BOOLEAN` | NOT NULL, DEFAULT false |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT NOW() |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, auto-updated via trigger |

Row Level Security: enabled with a public-access policy (MVP).

Schema file: `supabase/schema.sql`

## State Management Strategy

### Server State (TanStack Query)
- Single query key: `['todos']`
- All todos fetched at once; filtering happens **client-side**
- Stale time: 60 seconds
- Optimistic updates on all mutations with rollback on failure

### UI State (React)
- `filter: FilterOption` — managed in `FilterContext`, accessible globally
- `isEditing: boolean` — local to `TodoItem`
- `editValue: string` — local to `TodoItem`
- Form input value — local to `TodoInput`

## Filtering Architecture

Client-side filtering was chosen over server-side for:
1. **Simpler query key management** — one cache for all mutations
2. **Instant filter switching** — no network round-trip
3. **Count accuracy** — all counts computed from the same dataset

The filtering logic lives in `page.tsx` using `useMemo`.

## Optimistic Updates Pattern

All mutations follow this pattern:
1. `onMutate`: Cancel in-flight queries → snapshot current cache → apply optimistic change
2. `onError`: Restore snapshot (rollback)
3. `onSettled`: Invalidate query to sync with server truth

## Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| `page.tsx` | Owns filter state, passes filtered todos + counts to children |
| `TodoInput` | Form validation, calls `useCreateTodo` |
| `TodoFilter` | Reads filter from context, displays count badges |
| `TodoItem` | Local edit state, calls toggle/update/delete mutations |
| `TodoList` | Renders items, handles loading/error/empty branching |
| `TodoStats` | Displays active count, calls `useClearCompleted` |
