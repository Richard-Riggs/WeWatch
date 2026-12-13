import { useSearchParams } from 'react-router'
import { isMovieSort, type MovieFilters } from '@/queries/moviesQuery'
import { isMovieLanguage } from '@/lib/movieLanguages'

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sort = searchParams.get('sort')
  const language = searchParams.get('language')

  const filters: MovieFilters = {
    genreIds: searchParams.getAll('genres').map(Number),
    language: isMovieLanguage(language) && language !== 'en' ? language : undefined,
    providerIds: searchParams.getAll('services').map(Number),
    query: searchParams.get('q') ?? undefined,
    sort: isMovieSort(sort) ? sort : undefined,
  }

  const setFilters = ({ genreIds, language, providerIds, query, sort }: MovieFilters) => {
    setSearchParams({
      genres: genreIds?.map(String) ?? [],
      language: language ? [language] : [],
      services: providerIds?.map(String) ?? [],
      q: query ? [query] : [],
      sort: sort ? [sort] : [],
    })
  }

  return { filters, setFilters }
}
