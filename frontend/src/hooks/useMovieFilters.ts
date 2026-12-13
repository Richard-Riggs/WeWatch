import { useSearchParams } from 'react-router'
import { isMovieSort, type MovieFilters } from '@/queries/moviesQuery'
import { isMovieLanguage } from '@/lib/movieLanguages'

const parseIds = (values: string[]) =>
  values
    .flatMap((value) => value.split(','))
    .filter(Boolean)
    .map(Number)

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sort = searchParams.get('sort')
  const language = searchParams.get('language')

  const filters: MovieFilters = {
    genreIds: parseIds(searchParams.getAll('genres')),
    language: isMovieLanguage(language) && language !== 'en' ? language : undefined,
    providerIds: parseIds(searchParams.getAll('services')),
    query: searchParams.get('q') ?? undefined,
    sort: isMovieSort(sort) ? sort : undefined,
  }

  const setFilters = ({ genreIds, language, providerIds, query, sort }: MovieFilters) => {
    const params = new URLSearchParams()
    if (genreIds?.length) params.set('genres', genreIds.join(','))
    if (language) params.set('language', language)
    if (providerIds?.length) params.set('services', providerIds.join(','))
    if (query) params.set('q', query)
    if (sort) params.set('sort', sort)
    setSearchParams(params)
  }

  return { filters, setFilters }
}
