import { useRef } from 'react'
import { useOnVisible } from '@/hooks/useOnVisible'
import MovieCard, { MovieCardSkeleton } from '@/components/movies/MovieCard'
import { useInfiniteMovies } from '@/hooks/useInfiniteMovies'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import MovieFiltersBar from '@/components/movies/MovieFiltersBar'
import DiscoverHeading from '@/components/movies/DiscoverHeading'
import MovieDetailsModal from '@/components/movies/MovieDetailsModal'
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
      <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {movies && movies.map((movie) => <MovieCard key={`movie-${movie.id}`} movie={movie} />)}
        {(isPending || isFetchingNextPage) &&
          Array.from({ length: 10 }, (_, i) => <MovieCardSkeleton key={`skeleton-${i}`} />)}
      </div>
      <div ref={sentinelRef} aria-hidden />
      <MovieDetailsModal movies={movies} />
    </div>
  )
}
