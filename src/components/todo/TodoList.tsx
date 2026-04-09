'use client'

import { useFilter } from '@/contexts/FilterContext'
import { Skeleton } from '@/components/ui/Skeleton'
import { TodoEmpty } from './TodoEmpty'
import { TodoItem } from './TodoItem'
import type { Todo } from '@/types/todo'

interface TodoListProps {
  todos: Todo[]
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

export function TodoList({ todos, isLoading, isError, onRetry }: TodoListProps) {
  const { filter } = useFilter()

  if (isLoading) return <LoadingSkeleton />

  if (isError) {
    return (
      <div className="py-14 text-center">
        <p className="text-sm text-slate-500">Failed to load tasks</p>
        <button
          onClick={onRetry}
          className="mt-3 text-sm text-slate-900 underline underline-offset-4 hover:text-slate-600 focus-visible:outline-none"
        >
          Try again
        </button>
      </div>
    )
  }

  if (todos.length === 0) {
    return <TodoEmpty filter={filter} />
  }

  return (
    <ul role="list">
      {todos.map((todo) => (
        <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>
      ))}
    </ul>
  )
}

function LoadingSkeleton() {
  return (
    <div aria-label="Loading tasks" aria-busy="true">
      {[75, 55, 65].map((width, i) => (
        <div key={i} className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-4 rounded" style={{ width: `${width}%` }} />
        </div>
      ))}
    </div>
  )
}
