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
import { Button } from '@/components/ui/button'
export default function DiscoverPage() {
  const { filters, setFilters } = useMovieFilters()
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
      {movies?.length === 0 && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-muted-foreground">
            {filters.query ? `No movies match “${filters.query}”` : 'No movies match these filters'}
          </p>
          {!filters.query && (
            <Button variant="outline" onClick={() => setFilters({ sort: filters.sort })}>
              Clear filters
            </Button>
          )}
        </div>
      )}
      <div ref={sentinelRef} aria-hidden />
      <MovieDetailsModal />
    </div>
  )
}
