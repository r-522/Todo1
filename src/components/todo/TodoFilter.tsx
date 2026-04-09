'use client'

import { cn } from '@/lib/utils'
import { useFilter } from '@/contexts/FilterContext'
import { FILTER_OPTIONS } from '@/constants'

interface FilterCounts {
  all: number
  active: number
  completed: number
}

interface TodoFilterProps {
  counts: FilterCounts
}

export function TodoFilter({ counts }: TodoFilterProps) {
  const { filter, setFilter } = useFilter()

  return (
    <nav className="flex items-center gap-0.5" aria-label="Filter tasks">
      {FILTER_OPTIONS.map(({ value, label }) => {
        const isActive = filter === value
        return (
          <button
            key={value}
            onClick={() => setFilter(value)}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'flex items-center gap-1.5 rounded-md px-3 py-1.5',
              'text-sm font-medium transition-colors duration-100',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1',
              isActive
                ? 'bg-slate-900 text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            )}
          >
            {label}
            <span
              className={cn(
                'tabular-nums text-xs',
                isActive ? 'text-slate-400' : 'text-slate-400'
              )}
            >
              {counts[value]}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
