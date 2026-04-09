'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase/client'
import { QUERY_KEYS } from '@/constants'
import type { Todo } from '@/types/todo'

type QuerySnapshot = [readonly unknown[], Todo[] | undefined][]

function getSnapshots(queryClient: ReturnType<typeof useQueryClient>): QuerySnapshot {
  return queryClient.getQueriesData<Todo[]>({ queryKey: QUERY_KEYS.todos })
}

function restoreSnapshots(
  queryClient: ReturnType<typeof useQueryClient>,
  snapshots: QuerySnapshot
) {
  snapshots.forEach(([key, data]) => queryClient.setQueryData(key, data))
}

export function useCreateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (title: string): Promise<Todo> => {
      const { data, error } = await supabase
        .from('todos')
        .insert([{ title }])
        .select()
        .single()
      if (error) throw new Error(error.message)
      return data as Todo
    },
    onMutate: async (title) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
      const snapshots = getSnapshots(queryClient)

      const optimistic: Todo = {
        id: `optimistic-${Date.now()}`,
        title,
        completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      queryClient.setQueriesData<Todo[]>(
        { queryKey: QUERY_KEYS.todos },
        (prev) => (prev ? [optimistic, ...prev] : [optimistic])
      )

      return { snapshots }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx) restoreSnapshots(queryClient, ctx.snapshots)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
    },
  })
}

export function useToggleTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      completed,
    }: {
      id: string
      completed: boolean
    }): Promise<Todo> => {
      const { data, error } = await supabase
        .from('todos')
        .update({ completed })
        .eq('id', id)
        .select()
        .single()
      if (error) throw new Error(error.message)
      return data as Todo
    },
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
      const snapshots = getSnapshots(queryClient)

      queryClient.setQueriesData<Todo[]>(
        { queryKey: QUERY_KEYS.todos },
        (prev) => prev?.map((t) => (t.id === id ? { ...t, completed } : t))
      )

      return { snapshots }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx) restoreSnapshots(queryClient, ctx.snapshots)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
    },
  })
}

export function useUpdateTodoTitle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      title,
    }: {
      id: string
      title: string
    }): Promise<Todo> => {
      const { data, error } = await supabase
        .from('todos')
        .update({ title })
        .eq('id', id)
        .select()
        .single()
      if (error) throw new Error(error.message)
      return data as Todo
    },
    onMutate: async ({ id, title }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
      const snapshots = getSnapshots(queryClient)

      queryClient.setQueriesData<Todo[]>(
        { queryKey: QUERY_KEYS.todos },
        (prev) => prev?.map((t) => (t.id === id ? { ...t, title } : t))
      )

      return { snapshots }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx) restoreSnapshots(queryClient, ctx.snapshots)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const { error } = await supabase.from('todos').delete().eq('id', id)
      if (error) throw new Error(error.message)
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
      const snapshots = getSnapshots(queryClient)

      queryClient.setQueriesData<Todo[]>(
        { queryKey: QUERY_KEYS.todos },
        (prev) => prev?.filter((t) => t.id !== id)
      )

      return { snapshots }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx) restoreSnapshots(queryClient, ctx.snapshots)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
    },
  })
}

export function useClearCompleted() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (): Promise<void> => {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('completed', true)
      if (error) throw new Error(error.message)
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.todos })
      const snapshots = getSnapshots(queryClient)

      queryClient.setQueriesData<Todo[]>(
        { queryKey: QUERY_KEYS.todos },
        (prev) => prev?.filter((t) => !t.completed)
      )

      return { snapshots }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx) restoreSnapshots(queryClient, ctx.snapshots)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos })
    },
  })
}
