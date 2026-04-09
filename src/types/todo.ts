import { z } from 'zod'
import { TODO_MAX_LENGTH } from '@/constants'

export type FilterOption = 'all' | 'active' | 'completed'

export interface Todo {
  id: string
  title: string
  completed: boolean
  created_at: string
  updated_at: string
}

export type TodoInsert = Pick<Todo, 'title'>
export type TodoUpdate = Partial<Pick<Todo, 'title' | 'completed'>>

export const todoTitleSchema = z
  .string()
  .min(1, 'Title cannot be empty')
  .max(TODO_MAX_LENGTH, `Title must be ${TODO_MAX_LENGTH} characters or fewer`)
  .trim()
