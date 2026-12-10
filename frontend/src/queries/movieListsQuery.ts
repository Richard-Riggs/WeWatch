import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { MovieList } from '@/types/movieList'

export const movieListsQuery = queryOptions({
  queryKey: ['movieLists'],
  queryFn: async () => (await api.get<{ movieLists: MovieList[] }>('/lists')).movieLists,
  staleTime: 60_000,
})
