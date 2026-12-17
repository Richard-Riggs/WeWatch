import {
  mutationOptions,
  type QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { api } from '@/lib/api'
import { movieListQuery } from '@/queries/movieListQuery'
import { movieListsQuery } from '@/queries/movieListsQuery'
import type { MovieList, MovieListDetail } from '@/types/movieList'

type Variables = { movieId: number; isOnList: boolean }
type ListRef = Pick<MovieList, 'id' | 'name'>

const { queryKey } = movieListsQuery
const mutationKey = ['movieLists', 'setMovie']

export function useSetMovieOnList(list: ListRef) {
  const queryClient = useQueryClient()
  return useMutation(setMovieOnListOptions(queryClient, list))
}

// For adding movie without useMutation
export async function addMovieToList(queryClient: QueryClient, list: ListRef, movieId: number) {
  try {
    await queryClient
      .getMutationCache()
      .build(queryClient, setMovieOnListOptions(queryClient, list))
      .execute({ movieId, isOnList: true })
    return true
  } catch {
    return false // the mutation cache has already shown the error toast
  }
}

function setMovieOnListOptions(queryClient: QueryClient, list: ListRef) {
  const detailKey = movieListQuery(list.id).queryKey
  const applyToCache = (movieId: number, isOnList: boolean) =>
    queryClient.setQueryData(
      queryKey,
      (lists) => lists && setMovieOnList(lists, list.id, movieId, isOnList)
    )

  // Optimistic update: we assume it's going to be successful and immediately update the
  // cache without waiting on response/refetch. If there's an error we revert cache
  return mutationOptions({
    mutationKey,
    scope: { id: `movie-list-${list.id}` },
    meta: { errorToast: { title: `Couldn't update ${list.name}` } },
    mutationFn: ({ movieId, isOnList }: Variables) =>
      isOnList
        ? api.post(`/lists/${list.id}/items`, { tmdbId: movieId })
        : api.delete(`/lists/${list.id}/items/${movieId}`),
    onMutate: async ({ movieId, isOnList }) => {
      // Update cache on both the index query and the details/show query.
      await queryClient.cancelQueries({ queryKey })
      applyToCache(movieId, isOnList)
      const previousDetail = queryClient.getQueryData(detailKey)
      if (!isOnList) {
        queryClient.setQueryData(detailKey, (detail) => detail && removeItem(detail, movieId))
      }
      return { previousDetail }
    },
    onError: (_error, { movieId, isOnList }, context) => {
      applyToCache(movieId, !isOnList)
      if (context?.previousDetail) queryClient.setQueryData(detailKey, context.previousDetail)
    },
    onSettled: () => {
      // Only refetch the movie list data after the last queued mutation is finished.
      // So if someone is rapidly checking/unchecking the movie, we only refetch once.
      // Mutation is still considered pending, so the queue still has 1 mutation.
      if (queryClient.isMutating({ mutationKey }) === 1) {
        return queryClient.invalidateQueries({ queryKey })
      }
    },
  })
}

function setMovieOnList(lists: MovieList[], listId: number, movieId: number, isOnList: boolean) {
  return lists.map((list) => {
    if (list.id !== listId || list.movieIds.includes(movieId) === isOnList) return list

    const movieIds = isOnList
      ? [...list.movieIds, movieId]
      : list.movieIds.filter((id) => id !== movieId)
    return { ...list, movieIds, movieCount: movieIds.length }
  })
}

function removeItem(detail: MovieListDetail, movieId: number): MovieListDetail {
  const items = detail.items.filter((item) => item.movie.id !== movieId)
  const movieIds = detail.movieIds.filter((id) => id !== movieId)
  return { ...detail, items, movieIds, movieCount: items.length }
}
