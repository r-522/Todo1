'use client'

import { useMemo } from 'react'
import { FilterProvider, useFilter } from '@/contexts/FilterContext'
import { useTodos } from '@/hooks/useTodos'
import { TodoFilter } from '@/components/todo/TodoFilter'
import { TodoInput } from '@/components/todo/TodoInput'
import { TodoList } from '@/components/todo/TodoList'
import { TodoStats } from '@/components/todo/TodoStats'
import type { FilterOption, Todo } from '@/types/todo'

function applyFilter(todos: Todo[], filter: FilterOption): Todo[] {
  if (filter === 'active') return todos.filter((t) => !t.completed)
  if (filter === 'completed') return todos.filter((t) => t.completed)
  return todos
}

function TodoApp() {
  const { filter } = useFilter()
  const { data: todos = [], isLoading, isError, refetch } = useTodos()

  const filteredTodos = useMemo(
    () => applyFilter(todos, filter),
    [todos, filter]
  )

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  )

  return (
    <main className="min-h-screen px-4 py-12 pb-safe sm:py-20">
      <div className="mx-auto w-full max-w-lg">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Todo
          </h1>
          <p className="mt-1 text-sm text-slate-400">Stay on top of your tasks</p>
        </header>

        <div className="space-y-4">
          <TodoInput />

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {!isLoading && (
              <div className="border-b border-slate-100 px-3 py-2.5">
                <TodoFilter counts={counts} />
              </div>
            )}

            <TodoList
              todos={filteredTodos}
              isLoading={isLoading}
              isError={isError}
              onRetry={() => void refetch()}
            />

            {!isLoading && !isError && (
              <TodoStats
                activeCount={counts.active}
                completedCount={counts.completed}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default function Page() {
  return (
    <FilterProvider>
      <TodoApp />
    </FilterProvider>
  )
}
