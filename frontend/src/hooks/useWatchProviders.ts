import { useQuery } from '@tanstack/react-query'
import { watchProvidersQuery } from '@/queries/watchProvidersQuery'

export function useWatchProviders() {
  const query = useQuery(watchProvidersQuery)
  const { data } = query
  return {
    watchProviders: data?.watchProviders,
    query,
  }
}
