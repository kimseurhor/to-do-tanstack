/**
 * Interface Adapters - Controllers
 * Converts HTTP/RPC requests to Application layer DTOs and vice versa
 */

import { TodoService } from '@/application/services/TodoService'
import {
  CreateTodoDTO,
  UpdateTodoDTO,
  ToggleTodoDTO,
  TodoResponseDTO,
} from '@/application/dtos/TodoDTO'

export class TodoController {
  constructor(private todoService: TodoService) {}

  async handleCreateTodo(name: string): Promise<TodoResponseDTO> {
    const dto: CreateTodoDTO = { name }
    return await this.todoService.createTodo(dto)
  }

  async handleUpdateTodo(id: string, name: string): Promise<TodoResponseDTO> {
    const dto: UpdateTodoDTO = { id, name }
    return await this.todoService.updateTodo(dto)
  }

  async handleDeleteTodo(id: string): Promise<void> {
    await this.todoService.deleteTodo(id)
  }

  async handleGetTodo(id: string): Promise<TodoResponseDTO | null> {
    return await this.todoService.getTodoById(id)
  }

  async handleGetAllTodos(): Promise<TodoResponseDTO[]> {
    return await this.todoService.getAllTodos()
  }

  async handleToggleTodo(id: string, isComplete: boolean): Promise<TodoResponseDTO> {
    const dto: ToggleTodoDTO = { id, isComplete }
    return await this.todoService.toggleTodo(dto)
  }
}
