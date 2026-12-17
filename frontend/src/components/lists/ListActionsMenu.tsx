import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import DeleteListDialog from '@/components/lists/DeleteListDialog'
import ListNameDialog from '@/components/lists/ListNameDialog'
import ListNameForm from '@/components/lists/ListNameForm'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useRenameMovieList } from '@/hooks/useRenameMovieList'
import type { MovieList } from '@/types/movieList'

type Props = {
  list: Pick<MovieList, 'id' | 'name' | 'movieCount'>
  className?: string
  onDeleted?: () => void
}

export default function ListActionsMenu({ list, className, onDeleted }: Props) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const rename = useRenameMovieList(list.id)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              className={className}
              aria-label={`Options for ${list.name}`}
            />
          }
        >
          <EllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsRenaming(true)}>
            <Pencil />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => setIsDeleting(true)}>
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ListNameDialog title="Rename watchlist" open={isRenaming} onOpenChange={setIsRenaming}>
        <ListNameForm
          defaultValue={list.name}
          submitLabel="Save"
          isPending={rename.isPending}
          error={rename.error}
          onSubmit={(values) => rename.mutate(values, { onSuccess: () => setIsRenaming(false) })}
          onCancel={() => setIsRenaming(false)}
        />
      </ListNameDialog>
      <DeleteListDialog
        list={list}
        open={isDeleting}
        onOpenChange={setIsDeleting}
        onDeleted={onDeleted}
      />
    </>
  )
}
