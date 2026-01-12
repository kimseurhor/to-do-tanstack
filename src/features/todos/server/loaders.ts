/**
 * Server Loaders - Data fetching
 * Uses Application Service for data retrieval
 */

import { createServerFn } from '@tanstack/react-start'
import { getTodoService } from '@/infrastructure/container'

const todoService = getTodoService()

export const serverLoader = createServerFn({ method: 'GET' }).handler(() => {
  return todoService.getAllTodos()
})
