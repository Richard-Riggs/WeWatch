import { useRef } from 'react'
import { useOnVisible } from '@/hooks/useOnVisible'
import MovieCard, { MovieCardSkeleton } from '@/components/movies/MovieCard'
import { useInfiniteMovies } from '@/hooks/useInfiniteMovies'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import MovieFiltersBar from '@/components/movies/MovieFiltersBar'
import DiscoverHeading from '@/components/movies/DiscoverHeading'
import MovieDetailsModal from '@/components/movies/MovieDetailsModal'
import MovieGrid from '@/components/movies/MovieGrid'
import AddToListButton from '@/components/lists/AddToListButton'
export default function DiscoverPage() {
  const { filters } = useMovieFilters()
  const { movies, isPending, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteMovies(filters)

  const sentinelRef = useRef<HTMLDivElement>(null)
  useOnVisible(sentinelRef, fetchNextPage, { enabled: hasNextPage && !isFetchingNextPage })

  return (
    <div>
      <MovieFiltersBar />
      <DiscoverHeading />
      <MovieGrid className="mt-2">
        {movies &&
          movies.map((movie) => (
            <MovieCard
              key={`movie-${movie.id}`}
              movie={movie}
              action={<AddToListButton movie={movie} />}
            />
          ))}
        {(isPending || isFetchingNextPage) &&
          Array.from({ length: 10 }, (_, i) => <MovieCardSkeleton key={`skeleton-${i}`} />)}
      </MovieGrid>
      <div ref={sentinelRef} aria-hidden />
      <MovieDetailsModal movies={movies} />
    </div>
  )
}
