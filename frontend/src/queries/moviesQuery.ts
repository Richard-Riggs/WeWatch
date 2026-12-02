import { infiniteQueryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Movie } from '@/types/movie'

export type MovieFilters = {
  genreIds?: number[]
  query?: string
}

export type MoviesResponse = {
  page: number
  results: Movie[]
  totalPages: number
  totalResults: number
}

export const moviesInfiniteQuery = (filters: MovieFilters) => {
  return infiniteQueryOptions({
    queryKey: ['movies', 'infinite', filters],
    queryFn: ({ pageParam }) => api.get<MoviesResponse>(`/movies`, { ...filters, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => {
      return last.page < Math.min(last.totalPages, 500) ? last.page + 1 : undefined
    },
    staleTime: 10 * 60_000,
  })
}
