/**
 * Repository Interface - Domain contract
 * Defines how data should be persisted/retrieved
 * Implementation is in Infrastructure layer
 */

import { TodoEntity } from "../entities/Todo"

export interface ITodoRepository {
  create(name: string): Promise<TodoEntity>
  update(id: string, name: string): Promise<TodoEntity>
  delete(id: string): Promise<void>
  getById(id: string): Promise<TodoEntity | null>
  getAll(): Promise<TodoEntity[]>
  toggle(id: string, isComplete: boolean): Promise<TodoEntity>
}
