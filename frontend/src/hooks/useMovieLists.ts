import { useQuery } from '@tanstack/react-query'
import { useSession } from '@/hooks/useSession'
import { movieListsQuery } from '@/queries/movieListsQuery'

export function useMovieLists() {
  const { isAuthenticated } = useSession()
  const query = useQuery({ ...movieListsQuery, enabled: isAuthenticated })
  return {
    movieLists: query.data,
    query,
  }
}
