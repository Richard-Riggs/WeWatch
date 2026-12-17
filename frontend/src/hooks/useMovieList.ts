import { useQuery } from '@tanstack/react-query'
import { movieListQuery } from '@/queries/movieListQuery'

export function useMovieList(id: number) {
  const query = useQuery(movieListQuery(id))
  return { movieList: query.data, query }
}
