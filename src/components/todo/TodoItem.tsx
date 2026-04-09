'use client'

import { useEffect, useRef, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { todoTitleSchema } from '@/types/todo'
import { useDeleteTodo, useToggleTodo, useUpdateTodoTitle } from '@/hooks/useTodoMutations'
import { Checkbox } from '@/components/ui/Checkbox'
import type { Todo } from '@/types/todo'

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.title)
  const inputRef = useRef<HTMLInputElement>(null)
  const saveGuardRef = useRef(false)

  const { mutate: toggle } = useToggleTodo()
  const { mutate: updateTitle } = useUpdateTodoTitle()
  const { mutate: deleteTodo } = useDeleteTodo()

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  // Keep editValue in sync when todo.title changes from an external update
  useEffect(() => {
    if (!isEditing) setEditValue(todo.title)
  }, [todo.title, isEditing])

  function commitEdit() {
    // Guard against double-fire from Enter keydown + subsequent blur
    if (saveGuardRef.current) return
    saveGuardRef.current = true

    const parsed = todoTitleSchema.safeParse(editValue)
    if (!parsed.success || parsed.data === todo.title) {
      setEditValue(todo.title)
      setIsEditing(false)
      saveGuardRef.current = false
      return
    }

    setIsEditing(false)
    updateTitle(
      { id: todo.id, title: parsed.data },
      {
        onError: () => setEditValue(todo.title),
      }
    )

    // Reset guard after blur has had a chance to fire
    setTimeout(() => {
      saveGuardRef.current = false
    }, 0)
  }

  function cancelEdit() {
    saveGuardRef.current = true
    setEditValue(todo.title)
    setIsEditing(false)
    setTimeout(() => {
      saveGuardRef.current = false
    }, 0)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      commitEdit()
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      cancelEdit()
    }
  }

  return (
    <div className="group flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0 animate-fade-in-down">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={(checked) =>
          toggle({ id: todo.id, completed: Boolean(checked) })
        }
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'active' : 'complete'}`}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent pb-px text-sm text-slate-900 outline-none border-b border-slate-400"
          aria-label="Edit task title"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
          className={cn(
            'flex-1 cursor-text select-none text-sm leading-relaxed',
            todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'
          )}
        >
          {todo.title}
        </span>
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        aria-label={`Delete "${todo.title}"`}
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded',
          'text-slate-300 transition-all duration-100',
          'hover:text-red-400',
          'opacity-0 group-hover:opacity-100 focus-visible:opacity-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400'
        )}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
