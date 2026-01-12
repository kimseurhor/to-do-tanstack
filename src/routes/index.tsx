import { LocalCountButton } from '@/shared/components/local-count-button'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { serverLoader } from '@/features/todos/server/loaders'
import { TodoListTable } from '@/features/todos/ui/TodoListTable'

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {
    return serverLoader()
  },
})

function App() {
  const todo = Route.useLoaderData()
  const completedCount = todo.filter(t => t.isComplete).length
  const totalCont = todo.length

  return (
    <div className='min-h-screen container space-y-8'>
      <div className="flex justify-center items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">
            Todo List TanStack
          </h1>
          {totalCont > 0 && (
            <Badge variant={'outline'}>
              {completedCount} / {totalCont} completed
            </Badge>
          )}
        </div>
        <div className='flex gap-2'>
          <LocalCountButton />
          <Button size={'sm'} asChild>
            <Link to='/todos/new'><PlusIcon />Add Todo</Link>
          </Button>
        </div>
      </div>
      <TodoListTable todos={todo} />
    </div>
  )
}