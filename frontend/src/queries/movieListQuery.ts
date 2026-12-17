import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { MovieListDetail } from '@/types/movieList'

export const movieListQuery = (id: number) =>
  queryOptions({
    queryKey: ['movieLists', id],
    queryFn: async () => (await api.get<{ movieList: MovieListDetail }>(`/lists/${id}`)).movieList,
  })
