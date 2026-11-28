import { useQuery } from '@tanstack/react-query'
import { type MoviesParams, moviesQuery } from '@/queries/moviesQuery'

export function useMovies(params: MoviesParams) {
  const query = useQuery(moviesQuery(params))
  return {
    query,
  }
}
