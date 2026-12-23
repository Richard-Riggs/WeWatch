import { useSearchParams } from 'react-router'
import type { MovieFilters } from '@/queries/moviesQuery'
import { filtersToSearchParams } from '@/lib/movieFilterParams'
import { isMovieLanguage } from '@/lib/movieLanguages'
import { isMovieSort } from '@/lib/movieSorts'
import { MAX_TAGS } from '@/components/movies/TagChipGroups'

const parseIds = (values: string[]) =>
  values
    .flatMap((value) => value.split(','))
    .filter(Boolean)
    .map(Number)

const parseSlugs = (values: string[]) => [
  ...new Set(
    values
      .flatMap((value) => value.split(','))
      .map((slug) => slug.trim())
      .filter(Boolean)
  ),
]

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
    tags: parseSlugs(searchParams.getAll('tags')).slice(0, MAX_TAGS),
  }

  const setFilters = (filters: MovieFilters) => setSearchParams(filtersToSearchParams(filters))

  return { filters, setFilters }
}
