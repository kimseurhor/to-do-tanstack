import { Button } from '@/shared/components/ui/button'
import { Checkbox } from '@/shared/components/ui/checkbox'
import { ActionButton } from '@/shared/components/ui/action-button'
import { TableCell, TableRow } from '@/shared/components/ui/table'
import { cn } from '@/lib/utils'
import { Link, useRouter } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { EditIcon, Trash2Icon } from 'lucide-react'
import { startTransition, useState } from 'react'
import { deleteFn, toggleFn } from '../server/actions'
import { formatDate } from '../lib/formatDate'

export function TodoTableRow({
  createdAt,
  id,
  isComplete,
  name,
}: {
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
    <TableRow
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target.closest("[data-actions]")) return

        setIsCurrentComplete(c => !c)
        startTransition(async () => {
          await toggleFnServer({ data: { id, isComplete: !isCurrentComplete } })
          router.invalidate()
        })
      }}
    >
      <TableCell>
        <Checkbox checked={isCurrentComplete} />
      </TableCell>

      <TableCell className={cn('font-medium', isCurrentComplete && 'text-muted-foreground line-through')}>
        {name}
      </TableCell>
      <TableCell className='text-sm text-muted-foreground'>{formatDate(createdAt)}</TableCell>
      <TableCell>
        <div className='flex items-center justify-end gap-1'>
          <Button variant={'ghost'} size={'icon-sm'} asChild>
            <Link to='/todos/$id/edit' params={{ id }}>
              <EditIcon />
            </Link>
          </Button>
          <ActionButton
            action={async () => {
              const res = await deteleFnServer({ data: { id } })
              router.invalidate()
              return res
            }}
            variant={'destructiveghost'}
            size={'icon-sm'}
          >
            <Trash2Icon />
          </ActionButton>
        </div>
      </TableCell>
    </TableRow>
  )
}
