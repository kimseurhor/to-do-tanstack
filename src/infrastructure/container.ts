/**
 * Dependency Injection Container
 * Manages service instantiation and dependency resolution
 */

import { TodoService } from '@/application/services/TodoService'
import { DrizzleTodoRepository } from './database/DrizzleTodoRepository'

// Singleton instances
let todoRepository: DrizzleTodoRepository | null = null
let todoService: TodoService | null = null

export function getTodoRepository(): DrizzleTodoRepository {
  if (!todoRepository) {
    todoRepository = new DrizzleTodoRepository()
  }
  return todoRepository
}

export function getTodoService(): TodoService {
  if (!todoService) {
    const repository = getTodoRepository()
    todoService = new TodoService(repository)
  }
  return todoService
}
