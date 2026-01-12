# Clean Architecture + Feature Slice Design

Your project combines two architectural patterns for maximum flexibility and scalability:

## Architecture Overview

### 1. **Clean Architecture Layers** (Organized by Responsibility)

```
src/
├── domain/                    ← Business Rules (Framework Independent)
│   ├── entities/
│   │   └── Todo.ts           # Core business logic
│   └── repositories/
│       └── ITodoRepository.ts # Contracts for data access
│
├── application/              ← Use Cases & Business Logic
│   ├── services/
│   │   └── TodoService.ts    # Orchestrates domain & infrastructure
│   └── dtos/
│       └── TodoDTO.ts        # Data transfer between layers
│
├── infrastructure/           ← Implementation Details
│   ├── database/
│   │   └── DrizzleTodoRepository.ts  # Concrete ORM implementation
│   └── container.ts          # Dependency injection
│
└── interface-adapters/       ← Converts between domains
    └── controllers/
        └── TodoController.ts  # Maps requests to application layer
```

### 2. **Feature Slice Design** (Organized by Feature)

```
src/features/
└── todos/                    ← Self-contained feature
    ├── pages/               # Page components
    │   ├── NewTodoPage.tsx
    │   └── EditTodoPage.tsx
    ├── ui/                  # Reusable components
    │   ├── TodoForm.tsx
    │   ├── TodoListTable.tsx
    │   └── TodoTableRow.tsx
    ├── server/              # Server integration
    │   ├── actions.ts       # Server functions (mutations)
    │   ├── loaders.ts       # Server functions (queries)
    │   └── detail.ts        # Server functions (single item)
    ├── lib/                 # Feature utilities
    │   └── formatDate.ts
    └── index.ts             # Barrel exports
```

## Data Flow

```
Request/Event
    ↓
[Feature Layer: UI Components] ← TodoForm.tsx, TodoListTable.tsx
    ↓
[Integration Layer: Server Actions] ← actions.ts, loaders.ts
    ↓
[Interface Adapters] ← TodoController (converts to DTOs)
    ↓
[Application Layer] ← TodoService (business orchestration)
    ↓
[Domain Layer] ← TodoEntity (business rules)
    ↓
[Infrastructure Layer] ← DrizzleTodoRepository (implements persistence)
    ↓
Database
```

## Layer Responsibilities

### **Domain Layer** 🎯
- **Purpose**: Core business logic, independent of frameworks
- **Contains**: Entities, Repository interfaces, Business rules
- **No dependencies on**: UI, Database, Framework libraries
- **Example**: `TodoEntity` with methods like `complete()`, `uncomplete()`, `rename()`

```typescript
const todo = new TodoEntity(data)
todo.complete()  // Pure business logic
todo.rename("New name")
```

### **Application Layer** 🔧
- **Purpose**: Use cases and service orchestration
- **Contains**: Services, DTOs, business logic coordination
- **Responsibilities**: 
  - Orchestrate domain entities and repositories
  - Transform data between layers
  - Implement use cases
- **Example**: `TodoService` coordinates between repository and domain

```typescript
async createTodo(input: CreateTodoDTO): Promise<TodoResponseDTO> {
  // Validates input
  // Creates entity
  // Calls repository
  // Transforms to DTO
}
```

### **Infrastructure Layer** 🔌
- **Purpose**: Implementation details (Database, external APIs, libraries)
- **Contains**: Repository implementations, ORM configurations
- **Responsibilities**:
  - Implement domain repository interfaces
  - Handle database operations
  - Manage external service integrations
- **Example**: `DrizzleTodoRepository` implements `ITodoRepository`

```typescript
async create(name: string): Promise<TodoEntity> {
  const result = await db.insert(todos).values({ name, isComplete: false })
  return new TodoEntity(result[0])
}
```

### **Interface Adapters Layer** 🔀
- **Purpose**: Convert between external world and application layer
- **Contains**: Controllers, Presenters, Request/Response handlers
- **Responsibilities**:
  - Accept external requests (HTTP, RPC, etc.)
  - Convert to application DTOs
  - Call application services
  - Format responses
- **Example**: `TodoController` converts requests to DTOs and calls service

```typescript
async handleCreateTodo(name: string): Promise<TodoResponseDTO> {
  const dto: CreateTodoDTO = { name }
  return await this.todoService.createTodo(dto)
}
```

### **Feature Layer** 🎨
- **Purpose**: User interface and feature-specific integration
- **Contains**: React components, server actions, feature utilities
- **Responsibilities**:
  - Render UI
  - Integrate with server actions
  - Handle user interactions
  - Feature-specific formatting/utilities
- **Example**: `TodoForm.tsx` uses server actions from feature

```typescript
const addTodoFn = useServerFn(addTodo)  // From feature/server/actions
await addTodoFn({ data: { name } })
```

## Dependency Flow

```
Outer layers depend on inner layers
↓
Features → Interface Adapters → Application → Domain
         ↘ Infrastructure ↗
         
But NEVER the reverse!
Domain & Application should NEVER import from Features/Infrastructure
```

## Key Principles

### ✅ **Testability**
Each layer is independently testable without mocking framework dependencies:

```typescript
// Test domain entity - no mocking needed
const todo = new TodoEntity({ id: '1', name: 'Test', ... })
todo.complete()
expect(todo.isComplete).toBe(true)

// Test service - mock only repository interface
const mockRepo = { create: jest.fn(), ... }
const service = new TodoService(mockRepo)
```

### ✅ **Maintainability**
- Business logic in domain layer (no framework changes needed)
- Easy to swap infrastructure (Drizzle → Prisma → SQL.js)
- Clear boundaries between concerns

### ✅ **Scalability**
- Add new features in feature slice
- Reuse services across features
- Extend domain entities with new business rules

### ✅ **Framework Independence**
- Domain layer works with vanilla JS
- Switch UI frameworks (React → Vue) without affecting domain
- Replace ORM without changing service layer

## Example: Creating a Todo

```
1. User submits form (Feature Layer)
   └─ TodoForm component triggers server action

2. Server Action processes request (Feature Integration)
   └─ calls todoService.createTodo()

3. Application Service validates & orchestrates (Application Layer)
   └─ calls todoRepository.create()

4. Infrastructure creates database record (Infrastructure Layer)
   └─ uses Drizzle ORM to insert

5. Domain Entity returned (Domain Layer)
   └─ TodoEntity with business logic ready

6. Response mapped to DTO (Application Layer)
   └─ TodoResponseDTO sent back to client
```

## Dependency Injection

Use the container to manage service instantiation:

```typescript
// In infrastructure/container.ts
export function getTodoService(): TodoService {
  if (!todoService) {
    const repository = getTodoRepository()
    todoService = new TodoService(repository)
  }
  return todoService
}

// In server actions
const todoService = getTodoService()
await todoService.createTodo(data)
```

## Adding a New Feature

1. **Create domain layer**:
   - Entity with business rules
   - Repository interface

2. **Create application layer**:
   - Service to orchestrate
   - DTOs for data transfer

3. **Create infrastructure layer**:
   - Repository implementation
   - Add to container

4. **Create feature layer**:
   - UI components
   - Server actions using service
   - Pages and utilities

5. **Create routes**:
   - Minimal route files importing feature pages

## When to Use Each Layer

| Task | Layer |
|------|-------|
| Business rules (e.g., todo must have a name) | Domain |
| Validate & coordinate data flow | Application |
| Database operations, API calls | Infrastructure |
| Convert external requests to DTOs | Interface Adapters |
| Render UI, user interactions | Features |

This architecture makes your codebase production-ready and enterprise-scalable! 🚀
