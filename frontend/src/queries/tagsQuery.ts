import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Tag } from '@/types/tag'

export const tagsQuery = queryOptions({
  queryKey: ['tags'],
  queryFn: () => api.get<{ tags: Tag[] }>('/tags'),
  staleTime: Infinity,
})
