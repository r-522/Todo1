'use client'

import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { todoTitleSchema } from '@/types/todo'
import { useCreateTodo } from '@/hooks/useTodoMutations'
import { TODO_MAX_LENGTH, TODO_CHAR_COUNTER_THRESHOLD } from '@/constants'

export function TodoInput() {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { mutate: createTodo, isPending } = useCreateTodo()

  const trimmed = value.trim()
  const showCounter = value.length >= TODO_CHAR_COUNTER_THRESHOLD

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = todoTitleSchema.safeParse(trimmed)
    if (!result.success) {
      setError(result.error.errors[0]?.message ?? 'Invalid input')
      return
    }
    setError(null)
    createTodo(result.data, {
      onSuccess: () => {
        setValue('')
        inputRef.current?.focus()
      },
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError(null)
          }}
          placeholder="Add a task…"
          maxLength={TODO_MAX_LENGTH}
          disabled={isPending}
          aria-label="New task title"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'todo-input-error' : undefined}
          className={cn(
            'h-11 flex-1 rounded-lg border px-4 text-sm',
            'bg-white text-slate-900 placeholder:text-slate-400',
            'outline-none transition-colors duration-150',
            'focus:border-slate-900 focus:ring-1 focus:ring-slate-900',
            error ? 'border-red-400' : 'border-slate-200',
            isPending && 'opacity-60'
          )}
        />
        <button
          type="submit"
          disabled={!trimmed || isPending}
          aria-label="Add task"
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg',
            'bg-slate-900 text-white',
            'transition-opacity duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-30'
          )}
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      <div className="flex h-5 items-center justify-between px-1 pt-1.5">
        {error ? (
          <p id="todo-input-error" role="alert" className="text-xs text-red-500">
            {error}
          </p>
        ) : (
          <span />
        )}
        {showCounter && (
          <p
            className={cn(
              'tabular-nums text-xs',
              value.length >= TODO_MAX_LENGTH ? 'text-red-500' : 'text-slate-400'
            )}
          >
            {value.length}/{TODO_MAX_LENGTH}
          </p>
        )}
      </div>
    </form>
  )
}
