import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ListNameInput } from '@/components/lists/ListNameForm'
import { api } from '@/lib/api'
import { movieListsQuery } from '@/queries/movieListsQuery'

export function useRenameMovieList(listId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    // Validation errors (422) display in the form
    meta: { errorToast: { title: "Couldn't rename watchlist", skipStatuses: [422] } },
    mutationFn: (input: ListNameInput) => api.patch(`/lists/${listId}`, input),
    // Returning the refetch keeps the mutation pending until both pages have the new name
    onSuccess: () => queryClient.invalidateQueries({ queryKey: movieListsQuery.queryKey }),
  })
}
