import { useQuery } from '@tanstack/react-query'
import { genresQuery } from '@/queries/genresQuery'

export function useGenres() {
  const query = useQuery(genresQuery)
  const { data } = query
  return {
    genres: data?.genres,
    query,
  }
}
