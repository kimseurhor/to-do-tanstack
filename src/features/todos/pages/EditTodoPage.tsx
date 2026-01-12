import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Link, useLoaderData } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'
import { TodoForm } from '../ui/TodoForm'
import { getTodoById } from '../server/detail'

export function EditTodoPage() {
  const todo = useLoaderData({ from: '/todos/$id/edit' })

  return (
    <div className='container space-y-2'>
      <Button
        asChild
        variant='ghost'
        size='sm'
        className='text-muted-foreground'
      >
        <Link to='/'>
          <ArrowLeftIcon /> Todo List
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Edit Todo</CardTitle>
          <CardDescription>Update your task</CardDescription>
        </CardHeader>
        <CardContent>
          <TodoForm todo={todo} />
        </CardContent>
      </Card>
    </div>
  )
}

export { getTodoById }
