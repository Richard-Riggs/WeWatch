import { useQuery } from '@tanstack/react-query'
import { useSession } from '@/hooks/useSession'
import { movieListsQuery } from '@/queries/movieListsQuery'

export function useMovieListCount(movieId: number) {
  const { isAuthenticated } = useSession()
  const { data } = useQuery({
    ...movieListsQuery,
    enabled: isAuthenticated,
    select: (lists) => lists.filter((list) => list.movieIds.includes(movieId)).length,
  })
  return data ?? 0
}
