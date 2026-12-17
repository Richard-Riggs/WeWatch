import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { movieListQuery } from '@/queries/movieListQuery'
import { movieListsQuery } from '@/queries/movieListsQuery'
import type { MovieList } from '@/types/movieList'

const { queryKey } = movieListsQuery

export function useDeleteMovieList(list: Pick<MovieList, 'id' | 'name'>) {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { errorToast: { title: `Couldn't delete ${list.name}` } },
    mutationFn: () => api.delete(`/lists/${list.id}`),
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey })
      queryClient.setQueryData(queryKey, (lists) => lists?.filter(({ id }) => id !== list.id))
      queryClient.removeQueries({ queryKey: movieListQuery(list.id).queryKey })
    },
  })
}
