import { useSearchParams } from 'react-router'
import type { MovieFilters } from '@/queries/moviesQuery'

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: MovieFilters = {
    genreIds: searchParams.getAll('genres').map(Number),
    query: searchParams.get('q') ?? undefined,
  }

  const setFilters = ({ genreIds, query }: MovieFilters) => {
    setSearchParams({
      genres: genreIds?.map(String) ?? [],
      q: query ? [query] : [],
    })
  }

  return { filters, setFilters }
}
