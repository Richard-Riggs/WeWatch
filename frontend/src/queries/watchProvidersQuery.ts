import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { WatchProvider } from '@/types/watchProvider'

export const watchProvidersQuery = queryOptions({
  queryKey: ['watchProviders'],
  queryFn: () => api.get<{ watchProviders: WatchProvider[] }>('/watch_providers'),
  staleTime: Infinity,
})
