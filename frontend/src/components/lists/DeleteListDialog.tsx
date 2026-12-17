import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { useDeleteMovieList } from '@/hooks/useDeleteMovieList'
import type { MovieList } from '@/types/movieList'

type Props = {
  list: Pick<MovieList, 'id' | 'name' | 'movieCount'>
  open: boolean
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}

export default function DeleteListDialog({ list, open, onOpenChange, onDeleted }: Props) {
  const { mutate, isPending } = useDeleteMovieList(list)

  const handleDelete = () =>
    mutate(undefined, {
      onSuccess: () => {
        onOpenChange(false)
        onDeleted?.()
      },
    })

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {list.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            {list.movieCount > 0 &&
              `Its ${list.movieCount} movie${list.movieCount === 1 ? '' : 's'} will be removed. `}
            This can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button variant="destructive" disabled={isPending} onClick={handleDelete}>
            {isPending && <Spinner data-icon="inline-start" />}
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
