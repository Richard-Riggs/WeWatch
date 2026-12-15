import { useQuery } from '@tanstack/react-query'
import { movieDetailsQuery } from '@/queries/movieDetailsQuery'

export function useMovieDetails(id: number | undefined) {
  const query = useQuery({ ...movieDetailsQuery(id!), enabled: id !== undefined })
  return { details: query.data?.movie, query }
}
