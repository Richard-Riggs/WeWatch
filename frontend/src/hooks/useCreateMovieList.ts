import { useMutation, useQueryClient } from '@tanstack/react-query'
import { omit } from 'es-toolkit'
import { addMovieToList } from '@/hooks/useSetMovieOnList'
import { api } from '@/lib/api'
import { movieListsQuery } from '@/queries/movieListsQuery'
import type { MovieList } from '@/types/movieList'

export type CreateMovieListInput = { name: string }

type CreatedMovieList = Omit<MovieList, 'posterPaths'> & { items: unknown[] }

const { queryKey } = movieListsQuery

export function useCreateMovieList(movieId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    // Validation errors (422) display in the form
    meta: { errorToast: { title: "Couldn't create list", skipStatuses: [422] } },
    mutationFn: async (input: CreateMovieListInput) =>
      (await api.post<{ movieList: CreatedMovieList }>('/lists', input)).movieList,
    onSuccess: async (createdList) => {
      const list = { ...omit(createdList, ['items']), posterPaths: [] }
      await queryClient.cancelQueries({ queryKey })
      queryClient.setQueryData(queryKey, (lists) => lists && [list, ...lists])
      addMovieToList(queryClient, list, movieId)
    },
  })
}
