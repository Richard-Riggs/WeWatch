import { useQuery, useQueryClient } from '@tanstack/react-query'
import { omit } from 'es-toolkit'
import { movieListQuery } from '@/queries/movieListQuery'
import { movieListsQuery } from '@/queries/movieListsQuery'

export function useMovieList(id: number) {
  const queryClient = useQueryClient()
  const query = useQuery({
    ...movieListQuery(id),
    // The summary from the lists page shows the heading while the movies load
    placeholderData: () => {
      const summary = queryClient
        .getQueryData(movieListsQuery.queryKey)
        ?.find((list) => list.id === id)
      return summary && { ...omit(summary, ['posterPaths']), items: [] }
    },
  })
  return { movieList: query.data, query }
}
