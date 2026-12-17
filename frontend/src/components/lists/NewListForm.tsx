import ListNameForm from '@/components/lists/ListNameForm'
import { useCreateMovieList } from '@/hooks/useCreateMovieList'
import type { MovieList } from '@/types/movieList'

type Props = {
  movieId?: number
  label?: string
  className?: string
  onCreated?: (list: MovieList) => void
  onCancel?: () => void
}

export default function NewListForm({ movieId, label, className, onCreated, onCancel }: Props) {
  const { mutate, isPending, error } = useCreateMovieList(movieId)

  return (
    <ListNameForm
      submitLabel="Create watchlist"
      label={label}
      isPending={isPending}
      error={error}
      onSubmit={(values) => mutate(values, { onSuccess: onCreated })}
      onCancel={onCancel}
      className={className}
    />
  )
}
