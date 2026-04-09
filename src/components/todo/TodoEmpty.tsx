import type { FilterOption } from '@/types/todo'

interface EmptyMessage {
  title: string
  subtitle: string
}

const MESSAGES: Record<FilterOption, EmptyMessage> = {
  all: {
    title: 'No tasks yet',
    subtitle: 'Add a task above to get started',
  },
  active: {
    title: 'Nothing active',
    subtitle: 'All your tasks are complete',
  },
  completed: {
    title: 'Nothing completed',
    subtitle: 'Tasks you finish will appear here',
  },
}

interface TodoEmptyProps {
  filter: FilterOption
}

export function TodoEmpty({ filter }: TodoEmptyProps) {
  const { title, subtitle } = MESSAGES[filter]

  return (
    <div className="py-16 text-center">
      <p className="text-sm font-medium text-slate-900">{title}</p>
      <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
    </div>
  )
}
