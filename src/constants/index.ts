export const TODO_MAX_LENGTH = 500
export const TODO_CHAR_COUNTER_THRESHOLD = 450

// Centralized query keys — never hardcode these inline
export const QUERY_KEYS = {
  todos: ['todos'] as const,
} as const

// Defined without importing FilterOption to avoid circular dependency with types/todo.ts
export const FILTER_OPTIONS = [
  { value: 'all' as const, label: 'All' },
  { value: 'active' as const, label: 'Active' },
  { value: 'completed' as const, label: 'Completed' },
] as const
