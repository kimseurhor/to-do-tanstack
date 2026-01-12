/**
 * Data Transfer Objects - Application layer
 * Handles data transformation between layers
 */

export interface CreateTodoDTO {
  name: string
}

export interface UpdateTodoDTO {
  id: string
  name: string
}

export interface ToggleTodoDTO {
  id: string
  isComplete: boolean
}

export interface TodoResponseDTO {
  id: string
  name: string
  isComplete: boolean
  createdAt: Date
  updatedAt: Date
}
