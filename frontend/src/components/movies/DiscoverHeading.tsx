import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { useWatchProviders } from '@/hooks/useWatchProviders'
import ServiceLogo from '@/components/movies/ServiceLogo'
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

function DiscoverSubtitle({ filters }: { filters: MovieFilters }) {
  const { watchProviders } = useWatchProviders()
  if (filters.query) return null

  const services = (watchProviders ?? []).filter(({ id }) => filters.providerIds?.includes(id))
  const language = movieLanguages.find(({ code }) => code === filters.language)
  if (services.length === 0 && !language) return null

  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
      {services.length > 0 && 'On'}
      {services.map(({ id, name, logoPath }) => (
        <span key={id} className="inline-flex items-center gap-1">
          <ServiceLogo logoPath={logoPath} className="size-4" />
          {name}
        </span>
      ))}
      {services.length > 0 && language && <span aria-hidden>·</span>}
      {language && <span>{language.name}</span>}
    </p>
  )
}

export default function DiscoverHeading() {
  const { filters } = useMovieFilters()
  const { genres } = useGenres()
  const heading = getHeading(filters, genres)

  return (
    <div>
      <h1 className="text-xl font-bold">{heading}</h1>
      <DiscoverSubtitle filters={filters} />
    </div>
  )
}
