import { createFileRoute } from '@tanstack/react-router'
import { NewTodoPage } from '@/features/todos/pages/NewTodoPage'

export const Route = createFileRoute('/todos/new/')({
  component: NewTodoPage,
})