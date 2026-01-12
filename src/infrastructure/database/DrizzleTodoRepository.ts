/**
 * Infrastructure - Database Implementation
 * Concrete implementation of the Repository interface using Drizzle ORM
 */

import { db } from '@/db'
import { todos } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { ITodoRepository } from '@/domain/repositories/ITodoRepository'
import { TodoEntity } from '@/domain/entities/Todo'

export class DrizzleTodoRepository implements ITodoRepository {
  async create(name: string): Promise<TodoEntity> {
    const result = await db.insert(todos).values({ name, isComplete: false }).returning()
    return new TodoEntity(result[0])
  }

  async update(id: string, name: string): Promise<TodoEntity> {
    const result = await db.update(todos).set({ name }).where(eq(todos.id, id)).returning()
    return new TodoEntity(result[0])
  }

  async delete(id: string): Promise<void> {
    await db.delete(todos).where(eq(todos.id, id))
  }

  async getById(id: string): Promise<TodoEntity | null> {
    const result = await db.query.todos.findFirst({ where: eq(todos.id, id) })
    return result ? new TodoEntity(result) : null
  }

  async getAll(): Promise<TodoEntity[]> {
    const result = await db.query.todos.findMany()
    return result.map(todo => new TodoEntity(todo))
  }

  async toggle(id: string, isComplete: boolean): Promise<TodoEntity> {
    const result = await db
      .update(todos)
      .set({ isComplete })
      .where(eq(todos.id, id))
      .returning()
    return new TodoEntity(result[0])
  }
}
