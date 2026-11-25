import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'

export const moviesQuery = (page: number) => {
  return queryOptions({
    queryKey: ['movies', page],
    queryFn: () => api.get(`/movies?page=${page}`),
  })
}
