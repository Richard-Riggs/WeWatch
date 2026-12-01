import { moviesInfiniteQuery, type MoviesParams } from '@/queries/moviesQuery'
import { useInfiniteQuery } from '@tanstack/react-query'
import { uniqBy } from 'es-toolkit'

export function useInfiniteMovies(params: Omit<MoviesParams, 'page'>) {
  const query = useInfiniteQuery(moviesInfiniteQuery(params))
  const { data, fetchNextPage, hasNextPage, isPending, isFetchingNextPage } = query
  const allMovies = data?.pages.flatMap((p) => p.results)
  // Handles edge case where movies change pages between requests (due to, say, reordered popularity rankings).
  const dedupedMovies = allMovies ? uniqBy(allMovies, (m) => m.id) : undefined

  return {
    movies: dedupedMovies,
    hasNextPage,
    fetchNextPage,
    isPending,
    isFetchingNextPage,
    totalResults: data?.pages[0].totalResults,
    query,
  }
}
