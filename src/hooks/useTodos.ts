'use client'

import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase/client'
import { QUERY_KEYS } from '@/constants'
import type { Todo } from '@/types/todo'

async function fetchAllTodos(): Promise<Todo[]> {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []) as Todo[]
}

export function useTodos() {
  return useQuery({
    queryKey: QUERY_KEYS.todos,
    queryFn: fetchAllTodos,
  })
}
