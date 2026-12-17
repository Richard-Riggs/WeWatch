import { useQueryClient } from '@tanstack/react-query'
import { X } from 'lucide-react'
import { toast } from '@/components/ui/toast'
import { addMovieToList, useSetMovieOnList } from '@/hooks/useSetMovieOnList'
import type { MovieList } from '@/types/movieList'

type Props = {
  list: Pick<MovieList, 'id' | 'name'>
  movie: { id: number; title: string }
}

export default function RemoveFromListButton({ list, movie }: Props) {
  const { mutate } = useSetMovieOnList(list)
  const queryClient = useQueryClient()
  const toastId = `removed-${list.id}-${movie.id}`

  const handleRemove = () => {
    mutate({ movieId: movie.id, isOnList: false })
    toast.add({
      id: toastId,
      type: 'success',
      title: `Removed ${movie.title}`,
      actionProps: {
        children: 'Undo',
        onClick: () => {
          toast.close(toastId)
          addMovieToList(queryClient, list, movie.id)
        },
      },
    })
  }

  return (
    <button
      type="button"
      aria-label={`Remove ${movie.title} from ${list.name}`}
      onClick={handleRemove}
      className="flex size-11 items-center justify-center rounded-md text-white opacity-80 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <X className="size-5 icon-shadow" aria-hidden />
    </button>
  )
}
