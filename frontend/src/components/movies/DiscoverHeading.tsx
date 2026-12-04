import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import type { Genre } from '@/types/genre'
import type { MovieFilters, MovieSort } from '@/queries/moviesQuery'

const MAX_NAMED_GENRES = 3
const sortPrefixes: Record<MovieSort, string> = {
  popularity: 'Popular',
  rating: 'Top Rated',
  release_date: 'Newest',
  title: 'A–Z',
}
const genreListFormat = new Intl.ListFormat('en', { type: 'disjunction' })

function getHeading(filters: MovieFilters, genres: Genre[] | undefined) {
  if (filters.query) return `Results for “${filters.query}”`

  const names = (genres ?? [])
    .filter((genre) => filters.genreIds?.includes(genre.id))
    .map((genre) => genre.name)

  const prefix = sortPrefixes[filters.sort ?? 'popularity']
  if (names.length === 0) return `${prefix} Movies`
  if (names.length > MAX_NAMED_GENRES) return `${prefix} in ${names.length} genres`
  return `${prefix} in ${genreListFormat.format(names)}`
}

export default function DiscoverHeading() {
  const { filters } = useMovieFilters()
  const { genres } = useGenres()
  const heading = getHeading(filters, genres)

  return <h1 className="text-xl font-bold">{heading}</h1>
}
