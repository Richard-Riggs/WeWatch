import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { MovieDetails } from '@/types/movie'

export const movieDetailsQuery = (id: number) =>
  queryOptions({
    queryKey: ['movies', 'details', id],
    queryFn: () => api.get<{ movie: MovieDetails }>(`/movies/${id}`),
    staleTime: 60 * 60 * 1000,
  })
