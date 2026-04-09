'use client'

import { cn } from '@/lib/utils'
import { useClearCompleted } from '@/hooks/useTodoMutations'

interface TodoStatsProps {
  activeCount: number
  completedCount: number
}

export function TodoStats({ activeCount, completedCount }: TodoStatsProps) {
  const { mutate: clearCompleted, isPending } = useClearCompleted()

  if (activeCount === 0 && completedCount === 0) return null

  return (
    <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
      <p
        className="tabular-nums text-xs text-slate-400"
        aria-live="polite"
        aria-atomic="true"
      >
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </p>

      {completedCount > 0 && (
        <button
          onClick={() => clearCompleted()}
          disabled={isPending}
          className={cn(
            'rounded text-xs text-slate-400 transition-colors duration-100',
            'hover:text-slate-900',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1',
            isPending && 'opacity-50'
          )}
        >
          Clear completed
        </button>
      )}
    </div>
  )
}
