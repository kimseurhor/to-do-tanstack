/**
 * Detail Loaders - Single item fetching
 * Uses Application Service for data retrieval
 */

import { createServerFn } from '@tanstack/react-start'
import { notFound } from '@tanstack/react-router'
import { getTodoService } from '@/infrastructure/container'

const todoService = getTodoService()

export const getTodoById = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const todo = await todoService.getTodoById(data.id)
    if (!todo) throw notFound()
    return todo
  })
