import { useQuery } from '@tanstack/react-query'
import { useSession } from '@/hooks/useSession'
import { movieListsQuery } from '@/queries/movieListsQuery'

export function useIsMovieSaved(movieId: number) {
  const { isAuthenticated } = useSession()
  const { data } = useQuery({
    ...movieListsQuery,
    enabled: isAuthenticated,
    select: (lists) => lists.some((list) => list.movieIds.includes(movieId)),
  })
  return data ?? false
}
