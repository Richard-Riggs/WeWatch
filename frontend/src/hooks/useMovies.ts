import { useQuery } from '@tanstack/react-query'
import { moviesQuery } from '@/queries/moviesQuery'

export function useMovies(page: number) {
  const query = useQuery(moviesQuery(page))
  return {
    query,
  }
}
