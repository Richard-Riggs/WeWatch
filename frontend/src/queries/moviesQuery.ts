import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'

export type MoviesParams = {
  page?: number
  genreIds?: number[]
  query?: string
}

export const moviesQuery = (params: MoviesParams) => {
  return queryOptions({
    queryKey: ['movies', params],
    queryFn: () => api.get(`/movies`, params),
  })
}
