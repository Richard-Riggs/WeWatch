import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import type { Genre } from '@/types/genre'
import type { MovieFilters, MovieSort } from '@/queries/moviesQuery'
import { movieLanguages } from '@/lib/movieLanguages'

const MAX_NAMED_GENRES = 3
const sortPrefixes: Record<MovieSort, string> = {
  popularity: 'Popular',
  rating: 'Top Rated',
  release_date: 'Newest',
}
const genreListFormat = new Intl.ListFormat('en', { type: 'disjunction' })

function getHeading(filters: MovieFilters, genres: Genre[] | undefined) {
  if (filters.query) return `Results for “${filters.query}”`

  const names = (genres ?? [])
    .filter((genre) => filters.genreIds?.includes(genre.id))
    .map((genre) => genre.name)

  const prefix = sortPrefixes[filters.sort ?? 'popularity']
  if (names.length === 0) return `${prefix} Movies`
  if (names.length > MAX_NAMED_GENRES) return `${prefix} Movies in ${names.length} genres`
  return `${prefix} ${genreListFormat.format(names)} Movies`
}

function getSubtitleParts(filters: MovieFilters): string[] {
  if (filters.query) return []

  const language = movieLanguages.find(({ code }) => code === filters.language)
  return language ? [language.name] : []
}

export default function DiscoverHeading() {
  const { filters } = useMovieFilters()
  const { genres } = useGenres()
  const heading = getHeading(filters, genres)
  const subtitle = getSubtitleParts(filters).join(' · ')

  return (
    <div>
      <h1 className="text-xl font-bold">{heading}</h1>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  )
}
