import { useQuery } from '@tanstack/react-query'
import { type MoviesParams, moviesQuery } from '@/queries/moviesQuery'

export function useMovies(params: MoviesParams) {
  const query = useQuery(moviesQuery(params))
  const { data } = query

  return {
    page: data?.page,
    movies: data?.results,
    totalPages: data?.totalPages,
    totalResults: data?.totalResults,
    query,
  }
}
