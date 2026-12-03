import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import type { Genre } from '@/types/genre'
import type { MovieFilters } from '@/queries/moviesQuery'

const MAX_NAMED_GENRES = 3
const genreListFormat = new Intl.ListFormat('en', { type: 'disjunction' })

function getHeading(filters: MovieFilters, genres: Genre[] | undefined) {
  if (filters.query) return `Results for “${filters.query}”`

  const names = (genres ?? [])
    .filter((genre) => filters.genreIds?.includes(genre.id))
    .map((genre) => genre.name)

  if (names.length === 0) return 'Popular Movies'
  if (names.length > MAX_NAMED_GENRES) return `Popular in ${names.length} genres`
  return `Popular in ${genreListFormat.format(names)}`
}

export default function DiscoverHeading() {
  const { filters } = useMovieFilters()
  const { genres } = useGenres()
  const heading = getHeading(filters, genres)

  return <h1 className="text-xl font-bold">{heading}</h1>
}
