import { infiniteQueryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Movie } from '@/types/movie'

export const movieSorts = ['popularity', 'rating', 'release_date'] as const
export type MovieSort = (typeof movieSorts)[number]

export const isMovieSort = (value: unknown): value is MovieSort =>
  movieSorts.includes(value as MovieSort)

export type MovieFilters = {
  genreIds?: number[]
  language?: string
  providerIds?: number[]
  query?: string
  sort?: MovieSort
}

export const activeFilterCount = ({ genreIds, language, providerIds }: MovieFilters) =>
  (genreIds?.length ?? 0) + (providerIds?.length ?? 0) + (language ? 1 : 0)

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
