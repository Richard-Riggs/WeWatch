import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Genre } from '@/types/genre'

export const genresQuery = queryOptions({
  queryKey: ['genres'],
  queryFn: () => api.get<{ genres: Genre[] }>('/genres'),
  staleTime: Infinity,
})
