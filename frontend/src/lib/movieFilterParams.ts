import type { MovieFilters } from '@/queries/moviesQuery'

export function filtersToSearchParams({
  genreIds,
  language,
  providerIds,
  query,
  sort,
  tags,
}: MovieFilters) {
  const params = new URLSearchParams()
  if (genreIds?.length) params.set('genres', genreIds.join(','))
  if (language) params.set('language', language)
  if (providerIds?.length) params.set('services', providerIds.join(','))
  if (query) params.set('q', query)
  if (sort) params.set('sort', sort)
  if (tags?.length) params.set('tags', tags.join(','))
  return params
}
