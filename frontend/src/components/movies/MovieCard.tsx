import type { Movie } from '@/types/movie'
import AddToListButton from '@/components/lists/AddToListButton'
import MoviePoster from '@/components/movies/MoviePoster'
import { Skeleton } from '@/components/ui/skeleton'
import { useSelectedMovieId } from '@/hooks/useSelectedMovieId'

type Props = {
  movie: Movie
}

export default function MovieCard({ movie }: Props) {
  const { openDetails } = useSelectedMovieId()

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => openDetails(movie.id)}
        className="block w-full rounded-md text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <MoviePoster posterPath={movie.posterPath} />
        <div className="mt-2 truncate text-sm">{movie.title}</div>
        <div className="text-xs text-muted-foreground">{movie.releaseDate.split('-')[0]}</div>
      </button>
      <AddToListButton movie={movie} className="absolute top-0 right-0" />
    </div>
  )
}

export function MovieCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-2/3" />
      <Skeleton className="mt-2 h-4" />
      <Skeleton className="mt-1 h-3 w-15" />
    </div>
  )
}
