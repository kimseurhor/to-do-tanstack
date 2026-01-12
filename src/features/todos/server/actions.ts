/**
 * Server Actions - Integration layer
 * Connects React Server Functions with Application Service (clean architecture)
 */

import { createServerFn } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { z } from 'zod'
import { getTodoService } from '@/infrastructure/container'

const todoService = getTodoService()

export const deleteFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await todoService.deleteTodo(data.id)
    return { error: false }
  })

export const toggleFn = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ id: z.string().min(1), isComplete: z.boolean() }))
  .handler(async ({ data }) => {
    await new Promise((res) => setTimeout(res, 500))
    await todoService.toggleTodo({ id: data.id, isComplete: data.isComplete })
  })

export const addTodo = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ name: z.string().min(1) }))
  .handler(async ({ data }) => {
    await todoService.createTodo({ name: data.name })
    throw redirect({ to: '/' })
  })

export const updateTodo = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ id: z.string().min(1), name: z.string().min(1) }))
  .handler(async ({ data }) => {
    await todoService.updateTodo({ id: data.id, name: data.name })
    throw redirect({ to: '/' })
  })
