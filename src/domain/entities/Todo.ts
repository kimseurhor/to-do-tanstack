/**
 * Domain Entity - Core business logic
 * Should be independent of frameworks and external dependencies
 */

export interface ITodo {
  id: string
  name: string
  isComplete: boolean
  createdAt: Date
  updatedAt: Date
}

export class TodoEntity implements ITodo {
  id: string
  name: string
  isComplete: boolean
  createdAt: Date
  updatedAt: Date

  constructor(data: ITodo) {
    this.id = data.id
    this.name = data.name
    this.isComplete = data.isComplete
    this.createdAt = data.createdAt
    this.updatedAt = data.updatedAt
  }

  // Business logic methods
  complete(): void {
    this.isComplete = true
    this.updatedAt = new Date()
  }

  uncomplete(): void {
    this.isComplete = false
    this.updatedAt = new Date()
  }

  rename(newName: string): void {
    if (!newName || newName.trim().length === 0) {
      throw new Error('Todo name cannot be empty')
    }
    this.name = newName.trim()
    this.updatedAt = new Date()
  }

  isOverdue(): boolean {
    return !this.isComplete && this.createdAt.getTime() < Date.now() - 30 * 24 * 60 * 60 * 1000
  }
}
