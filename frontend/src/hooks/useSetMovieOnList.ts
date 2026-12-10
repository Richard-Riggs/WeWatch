import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { movieListsQuery } from '@/queries/movieListsQuery'

type Variables = { movieId: number; isOnList: boolean }

export function useSetMovieOnList(listId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['movieLists', 'setMovie'],
    scope: { id: `movie-list-${listId}` },
    mutationFn: ({ movieId, isOnList }: Variables) =>
      isOnList
        ? api.post(`/lists/${listId}/items`, { tmdbId: movieId })
        : api.delete(`/lists/${listId}/items/${movieId}`),
    onSettled: () => queryClient.invalidateQueries({ queryKey: movieListsQuery.queryKey }),
  })
}
