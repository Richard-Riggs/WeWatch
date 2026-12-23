import { Clapperboard, Languages, Tag } from 'lucide-react'
import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { useTags } from '@/hooks/useTags'
import { useWatchProviders } from '@/hooks/useWatchProviders'
import RemovableBadge from '@/components/movies/RemovableBadge'
import ServiceLogo from '@/components/movies/ServiceLogo'
import type { Genre } from '@/types/genre'
import type { MovieFilters } from '@/queries/moviesQuery'
import { movieLanguages } from '@/lib/movieLanguages'
import { movieSortLabels } from '@/lib/movieSorts'

const MAX_NAMED_GENRES = 3
const genreListFormat = new Intl.ListFormat('en', { type: 'disjunction' })

function getHeading(filters: MovieFilters, genres: Genre[] | undefined) {
  if (filters.query) return `Results for “${filters.query}”`

  const names = (genres ?? [])
    .filter((genre) => filters.genreIds?.includes(genre.id))
    .map((genre) => genre.name)

  const prefix = movieSortLabels[filters.sort ?? 'popularity']
  if (names.length === 0) return `${prefix} Movies`
  if (names.length > MAX_NAMED_GENRES) return `${prefix} Movies in ${names.length} genres`
  return `${prefix} ${genreListFormat.format(names)} Movies`
}

function DiscoverSubtitle() {
  const { filters, setFilters } = useMovieFilters()
  const { genres } = useGenres()
  const { watchProviders } = useWatchProviders()
  const { tags } = useTags()
  if (filters.query) return null

  const selectedGenres = (genres ?? []).filter(({ id }) => filters.genreIds?.includes(id))
  const services = (watchProviders ?? []).filter(({ id }) => filters.providerIds?.includes(id))
  const language = movieLanguages.find(({ code }) => code === filters.language)
  const selectedTags = (filters.tags ?? []).flatMap(
    (slug) => tags?.find((tag) => tag.slug === slug) ?? []
  )
  const badgeCount =
    selectedGenres.length + selectedTags.length + services.length + (language ? 1 : 0)
  if (badgeCount === 0) return null

  const removeGenre = (id: number) =>
    setFilters({ ...filters, genreIds: filters.genreIds?.filter((genreId) => genreId !== id) })
  const removeService = (id: number) =>
    setFilters({
      ...filters,
      providerIds: filters.providerIds?.filter((providerId) => providerId !== id),
    })
  const removeTag = (slug: string) =>
    setFilters({ ...filters, tags: filters.tags?.filter((tagSlug) => tagSlug !== slug) })
  const removeLanguage = () => setFilters({ ...filters, language: undefined })
  const clearAll = () =>
    setFilters({ ...filters, genreIds: [], providerIds: [], language: undefined, tags: [] })

  return (
    <div className="mt-1.5 mb-3 flex flex-wrap gap-1.5">
      {selectedGenres.map(({ id, name }) => (
        <RemovableBadge
          key={id}
          label={name}
          icon={<Clapperboard data-icon="inline-start" aria-hidden />}
          onRemove={() => removeGenre(id)}
        />
      ))}
      {selectedTags.map(({ slug, label }) => (
        <RemovableBadge
          key={slug}
          label={label}
          icon={<Tag data-icon="inline-start" aria-hidden />}
          onRemove={() => removeTag(slug)}
        />
      ))}
      {services.map(({ id, name, logoPath }) => (
        <RemovableBadge
          key={id}
          label={name}
          icon={<ServiceLogo logoPath={logoPath} className="size-4" />}
          onRemove={() => removeService(id)}
          className="pl-1"
        />
      ))}
      {language && (
        <RemovableBadge
          label={language.name}
          icon={<Languages data-icon="inline-start" aria-hidden />}
          onRemove={removeLanguage}
        />
      )}
      {badgeCount >= 2 && (
        <button
          type="button"
          onClick={clearAll}
          className="h-7 px-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Clear all
        </button>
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
      <DiscoverSubtitle />
    </div>
  )
}
