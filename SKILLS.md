# SKILLS.md — Technology Patterns & Conventions

## TanStack Query v5

### Query Keys
All query keys are centralized in `src/constants/index.ts`:
```typescript
export const QUERY_KEYS = {
  todos: ['todos'] as const,
} as const
```
Never hardcode query keys inline.

### Query Configuration
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,  // 1 minute
      retry: 2,
    },
  },
})
```

### Optimistic Update Pattern
Every mutation follows this exact structure:
```typescript
useMutation({
  mutationFn: async (input) => { /* Supabase call */ },
  onMutate: async (input) => {
    await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
    const snapshots = queryClient.getQueriesData<Todo[]>({ queryKey: QUERY_KEYS.todos })
    queryClient.setQueriesData<Todo[]>({ queryKey: QUERY_KEYS.todos }, (prev) => /* update */)
    return { snapshots }
  },
  onError: (_err, _input, ctx) => {
    ctx?.snapshots.forEach(([key, data]) => queryClient.setQueryData(key, data))
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
  },
})
```

### No useState for Remote Data
```typescript
// ❌ Wrong
const [todos, setTodos] = useState<Todo[]>([])

// ✓ Correct
const { data: todos = [] } = useTodos()
```

## Zod Validation

All user input validated with Zod at the point of entry:
```typescript
const todoTitleSchema = z
  .string()
  .min(1, 'Title cannot be empty')
  .max(500, 'Title is too long')
  .trim()

// Usage
const result = todoTitleSchema.safeParse(rawInput)
if (!result.success) {
  setError(result.error.errors[0]?.message ?? 'Invalid input')
  return
}
// result.data is safe to use
```

## Supabase

### Client Setup
Singleton client in `src/lib/supabase/client.ts`. Never create multiple instances.

### Error Handling
```typescript
const { data, error } = await supabase.from('todos').select('*')
if (error) throw new Error(error.message)
// TanStack Query catches thrown errors and sets isError = true
```

### Query Pattern
```typescript
// Always chain .order() for consistent results
supabase.from('todos').select('*').order('created_at', { ascending: false })
```

## Next.js App Router

### Server vs Client Components
- Default to Server Components (no `'use client'`)
- Add `'use client'` only when needed:
  - Event handlers (`onClick`, `onChange`, etc.)
  - React hooks (`useState`, `useEffect`, etc.)
  - Browser-only APIs

### Environment Variables
- `NEXT_PUBLIC_*` — accessible in browser (Supabase URL/key)
- Document all required vars in `.env.example`

## Tailwind CSS

### Utility Function
Always use `cn()` from `@/lib/utils` for conditional classes:
```typescript
import { cn } from '@/lib/utils'

<div className={cn('base-class', condition && 'conditional-class', className)} />
```

### Design Tokens
Use semantic class names from Tailwind's slate palette for all colors. Avoid hex values in `className` strings. Custom values defined via CSS variables in `globals.css`.

## TypeScript Patterns

### Component Props
```typescript
// Define props interface above the component in the same file
interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) { ... }
```

### Type-Safe Event Handlers
```typescript
// Always type event parameters explicitly
function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) { ... }
function handleChange(e: React.ChangeEvent<HTMLInputElement>) { ... }
```

### Database Types
Minimal inline database type definition in `src/lib/supabase/client.ts` maps Supabase rows to the `Todo` type from `src/types/todo.ts`.
