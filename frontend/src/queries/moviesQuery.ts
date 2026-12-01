import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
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

export const moviesInfiniteQuery = (params: Omit<MoviesParams, 'page'>) => {
  return infiniteQueryOptions({
    queryKey: ['movies', 'infinite', params],
    queryFn: ({ pageParam }) => api.get<MoviesResponse>(`/movies`, { ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => {
      return last.page < Math.min(last.totalPages, 500) ? last.page + 1 : undefined
    },
    staleTime: 10 * 60_000,
  })
}
