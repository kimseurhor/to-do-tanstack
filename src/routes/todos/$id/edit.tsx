import { createFileRoute } from '@tanstack/react-router'
import { EditTodoPage, getTodoById } from '@/features/todos/pages/EditTodoPage'

export const Route = createFileRoute('/todos/$id/edit')({
  component: EditTodoPage,
  loader: ({ params }) => getTodoById({ data: params }),
})