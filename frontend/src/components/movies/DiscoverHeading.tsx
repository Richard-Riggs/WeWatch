import { cn } from 'cn'
import { Languages } from 'lucide-react'
import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { useWatchProviders } from '@/hooks/useWatchProviders'
import { Badge } from '@/components/ui/badge'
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
const badgeClassName = 'h-6 gap-1.5 text-muted-foreground'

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
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {services.map(({ id, name, logoPath }) => (
        <Badge key={id} variant="outline" className={cn(badgeClassName, 'pl-1')}>
          <ServiceLogo logoPath={logoPath} className="size-4" />
          {name}
        </Badge>
      ))}
      {language && (
        <Badge variant="outline" className={badgeClassName}>
          <Languages data-icon="inline-start" aria-hidden />
          {language.name}
        </Badge>
      )}
    </div>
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
