# Todo Feature Slice Design

## Overview
The todos feature is now organized as a complete feature slice with clear separation of concerns.

## Structure

```
src/features/todos/
├── index.ts              # Feature exports barrel file
├── pages/
│   ├── NewTodoPage.tsx   # New todo page component
│   └── EditTodoPage.tsx  # Edit todo page component
├── ui/
│   ├── TodoForm.tsx      # Form component (add/edit)
│   ├── TodoListTable.tsx # Table display component
│   └── TodoTableRow.tsx  # Table row component
├── server/
│   ├── loaders.ts        # Data loading functions
│   ├── actions.ts        # Server actions (create, update, delete, toggle)
│   └── detail.ts         # Detail/single item queries
└── lib/
    └── formatDate.ts     # Utility functions
```

## Key Improvements

### 1. **Pages Directory**
- Contains page-level components that directly correspond to routes
- `NewTodoPage.tsx` - Minimal route wrapper for /todos/new
- `EditTodoPage.tsx` - Minimal route wrapper for /todos/$id/edit

### 2. **Server Organization**
- **loaders.ts** - Query data (serverLoader for listing)
- **actions.ts** - Mutations (addTodo, updateTodo, deleteFn, toggleFn)
- **detail.ts** - Detail queries (getTodoById for edit page)

### 3. **Clean Route Files**
Route files are now minimal and only import from the feature:

```tsx
// src/routes/todos/new/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { NewTodoPage } from '@/features/todos/pages/NewTodoPage'

export const Route = createFileRoute('/todos/new/')({
  component: NewTodoPage,
})
```

### 4. **Barrel Exports**
The `index.ts` file provides convenient exports for the entire feature:

```tsx
import { TodoForm, serverLoader, addTodo } from '@/features/todos'
```

## Benefits

✅ **Scalability** - Easy to add new todo-related features
✅ **Maintainability** - All todo logic in one place
✅ **Testability** - Each module can be tested independently
✅ **Reusability** - Components and functions easily imported across the app
✅ **Clear Boundaries** - Feature is self-contained
✅ **Type Safety** - Proper TypeScript organization

## Migration Path

If you have other features, apply the same pattern:
```
src/features/
  ├── todos/        ✅ Complete
  ├── users/        (When needed)
  ├── auth/         (When needed)
  └── ...
```
