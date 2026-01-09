import { LocalCountButton } from '@/components/local-count-button'
import { ActionButton } from '@/components/ui/action-button'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/db'
import { todos } from '@/db/schema'
import { cn } from '@/lib/utils'
import { createFileRoute, Link, useRouter } from '@tanstack/react-router'
import { createServerFn, useServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { EditIcon, ListTodoIcon, PlusIcon, Trash2Icon } from 'lucide-react'
import { startTransition, use, useState } from 'react'
import { z } from 'zod'


const serverLoader = createServerFn({ method: "GET" }).handler(() => {
  return db.query.todos.findMany()
})

export const Route = createFileRoute('/')({
  component: App, loader: () => {
    return serverLoader()
  }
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

function TodoListTable({
  todos,
}: {
  todos: Array<{
    id: string
    name: string
    isComplete: boolean
    createdAt: Date

  }>
}) {
  if (todos.length === 0) {
    return <Empty className='border border-dashed'>
      <EmptyHeader>
        <EmptyMedia variant='icon'>
          <ListTodoIcon />
        </EmptyMedia>
        <EmptyTitle>No todos found</EmptyTitle>
        <EmptyDescription>Try adding a new todo</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to='/todos/new'><PlusIcon />Add Todo</Link>
        </Button>
      </EmptyContent>
    </Empty>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className='hover:bg-transparent'>
          <TableHead></TableHead>
          <TableHead>Task</TableHead>
          <TableHead>Created On</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {todos.map(todo => (
          <TodoTableRow key={todo.id} {...todo} />
        ))}
      </TableBody>
    </Table>
  )
}

const deleteFn = createServerFn({ method: "POST" }).inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await db.delete(todos).where(eq(todos.id, data.id))

    return { error: false }
  })

const toggleFn = createServerFn({ method: "POST" }).inputValidator(z.object({ id: z.string().min(1), isComplete: z.boolean() }))
  .handler(async ({ data }) => {
    await new Promise((res) => setTimeout(res, 500))
    await db.update(todos).set({ isComplete: data.isComplete }).where(eq(todos.id, data.id))
  })

function TodoTableRow({ createdAt, id, isComplete, name }: {
  id: string
  name: string
  isComplete: boolean
  createdAt: Date

}) {
  const deteleFnServer = useServerFn(deleteFn)
  const toggleFnServer = useServerFn(toggleFn)
  const [isCurrentComplete, setIsCurrentComplete] = useState(isComplete)
  const router = useRouter()
  return (
    <TableRow onClick={(e) => {
      const target = e.target as HTMLElement
      if (target.closest("[data-actions]")) return

      setIsCurrentComplete(c => !c)
      startTransition(async () => {
        await toggleFnServer({ data: { id, isComplete: !isCurrentComplete } })
        router.invalidate()
      })

    }}>
      <TableCell>
        <Checkbox checked={isCurrentComplete} />
      </TableCell>


      <TableCell className={cn('font-medium', isCurrentComplete && 'text-muted-foreground line-through')}>{name}</TableCell>
      <TableCell className='text-sm text-muted-foreground'>{formatDate(createdAt)}</TableCell>
      <TableCell>
        <div className='flex items-center justify-end gap-1'>
          <Button variant={'ghost'} size={'icon-sm'} asChild>
            <Link to='/todos/$id/edit' params={{ id }}>
              <EditIcon />
            </Link>
          </Button>
          <ActionButton action={async () => {
            const res = await deteleFnServer({ data: { id } })
            router.invalidate()
            return res
          }
          }
            variant={'destructiveghost'} size={'icon-sm'}>
            <Trash2Icon />
          </ActionButton>
        </div>
      </TableCell>

    </TableRow>
  )
}

function formatDate(date: Date) {
  const formater = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'short',
  })
  return formater.format(date)
}