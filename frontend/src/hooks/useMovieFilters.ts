import { useSearchParams } from 'react-router'
import { isMovieSort, type MovieFilters } from '@/queries/moviesQuery'

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sort = searchParams.get('sort')

  const filters: MovieFilters = {
    genreIds: searchParams.getAll('genres').map(Number),
    query: searchParams.get('q') ?? undefined,
    sort: isMovieSort(sort) ? sort : undefined,
  }

  const setFilters = ({ genreIds, query, sort }: MovieFilters) => {
    setSearchParams({
      genres: genreIds?.map(String) ?? [],
      q: query ? [query] : [],
      sort: sort ? [sort] : [],
    })
  }

  return { filters, setFilters }
}
