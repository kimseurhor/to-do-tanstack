/**
 * Application Service - Use cases
 * Orchestrates business logic between repositories and DTOs
 */

import { ITodoRepository } from '@/domain/repositories/ITodoRepository'
import {
  CreateTodoDTO,
  UpdateTodoDTO,
  ToggleTodoDTO,
  TodoResponseDTO,
} from '../dtos/TodoDTO'

export class TodoService {
  constructor(private todoRepository: ITodoRepository) {}

  async createTodo(input: CreateTodoDTO): Promise<TodoResponseDTO> {
    const todo = await this.todoRepository.create(input.name)
    return this.mapToDTO(todo)
  }

  async updateTodo(input: UpdateTodoDTO): Promise<TodoResponseDTO> {
    const todo = await this.todoRepository.update(input.id, input.name)
    return this.mapToDTO(todo)
  }

  async deleteTodo(id: string): Promise<void> {
    await this.todoRepository.delete(id)
  }

  async getTodoById(id: string): Promise<TodoResponseDTO | null> {
    const todo = await this.todoRepository.getById(id)
    return todo ? this.mapToDTO(todo) : null
  }

  async getAllTodos(): Promise<TodoResponseDTO[]> {
    const todos = await this.todoRepository.getAll()
    return todos.map(todo => this.mapToDTO(todo))
  }

  async toggleTodo(input: ToggleTodoDTO): Promise<TodoResponseDTO> {
    const todo = await this.todoRepository.toggle(input.id, input.isComplete)
    return this.mapToDTO(todo)
  }

  private mapToDTO(todo: any): TodoResponseDTO {
    return {
      id: todo.id,
      name: todo.name,
      isComplete: todo.isComplete,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    }
  }
}
