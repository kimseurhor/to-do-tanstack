import { FormEvent, useRef, useState } from 'react'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { LoadingSwap } from '@/shared/components/ui/loading-swap'
import { PlusIcon } from 'lucide-react'
import { useServerFn } from '@tanstack/react-start'
import { addTodo, updateTodo } from '../server/actions'

export function TodoForm({
  todo,
}: {
  todo?: {
    name: string
    id: string
  }
}) {
  const nameRef = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const addTodoFn = useServerFn(addTodo)
  const updateTodoFn = useServerFn(updateTodo)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const name = nameRef.current?.value
    if (!name) return

    setIsLoading(true)
    if (todo == null) {
      await addTodoFn({ data: { name } })
    } else {
      await updateTodoFn({ data: { name, id: todo.id } })
    }

    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className='flex gap-2'>
      <Input
        autoFocus
        ref={nameRef}
        placeholder='Enter yout todo....'
        className='flex-1'
        aria-label='Name'
        defaultValue={todo?.name}
      />
      <Button type='submit' disabled={isLoading}>
        <LoadingSwap isLoading={isLoading} className='flex gap-2 items-center'>
          {todo == null ? (
            <>
              <PlusIcon /> Add
            </>
          ) : (
            'Update'
          )}
        </LoadingSwap>
      </Button>
    </form>
  )
}
