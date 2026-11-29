import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Movie } from '@/types/movie'

export type MoviesParams = {
  page?: number
  genreIds?: number[]
  query?: string
}

export type MoviesResponse = {
  page: number
  results: Movie[]
  totalPages: number
  totalResults: number
}

export const moviesQuery = (params: MoviesParams) => {
  return queryOptions({
    queryKey: ['movies', params],
    queryFn: () => api.get<MoviesResponse>(`/movies`, params),
    staleTime: 10 * 60_000,
  })
}
