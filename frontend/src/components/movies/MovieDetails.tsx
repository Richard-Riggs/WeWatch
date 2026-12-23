import { CircleAlertIcon, StarIcon, TagIcon } from 'lucide-react'
import { Fragment, useState, type ComponentType, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { Movie, MovieDetails as Details } from '@/types/movie'
import { isNotFound } from '@/lib/apiError'
import { filtersToSearchParams } from '@/lib/movieFilterParams'
import { useMovieDetails } from '@/hooks/useMovieDetails'
import AddToListButton from '@/components/lists/AddToListButton'
import CastList from '@/components/movies/CastList'
import MoviePoster from '@/components/movies/MoviePoster'
import StreamingProviders from '@/components/movies/StreamingProviders'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

type TitleComponent = ComponentType<{ className?: string; children?: ReactNode }>

type Props = {
  movieId: number
  placeholder?: Movie
  Title: TitleComponent
}

const headerClassName =
  'relative -mt-18 flex items-stretch gap-3.5 px-4 md:-mt-30 md:items-start md:gap-6 md:px-8'
const titleColumnClassName = 'relative min-w-0 flex-1 md:pt-32'
const titleStackClassName = 'absolute inset-x-0 bottom-0 flex flex-col gap-0.5 md:static md:gap-1'
const posterClassName = 'w-24 shrink-0 self-start md:w-40'

export default function MovieDetails({ movieId, placeholder, Title }: Props) {
  const { details, query } = useMovieDetails(movieId)
  const loading = query.isPending
  const failed = query.isError && !isNotFound(query.error)
  const loadError = failed && (
    <LoadError onRetry={() => query.refetch()} retrying={query.isFetching} />
  )
  const movie = details ?? placeholder

  if (!movie) {
    return (
      <div>
        <HeaderSkeleton Title={Title} loading={loading} />
        {loadError && <div className="px-4 pt-4 pb-6 md:px-8 md:pt-6 md:pb-8">{loadError}</div>}
      </div>
    )
  }

  const year = movie.releaseDate.split('-')[0]

  return (
    <div>
      <MovieBackdrop backdropPath={movie.backdropPath} />
      <div className={headerClassName}>
        <MoviePoster
          posterPath={movie.posterPath}
          className={`${posterClassName} shadow-lg`}
          sizes="(min-width:768px) 160px, 96px"
        />
        <div className={titleColumnClassName}>
          <div className={titleStackClassName}>
            <Title className="text-[22px] leading-tight font-bold md:text-3xl">{movie.title}</Title>
            <MetaLine year={year} details={details} loading={loading} />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4.5 px-4 pt-4 pb-6 md:px-8 md:pt-6 md:pb-8">
        <Tags details={details} />
        <AddToListButton movie={movie} variant="button" className="md:h-10 md:w-fit md:px-4" />
        <div>
          {details?.tagline ? (
            <p className="mb-1.5 text-sm text-muted-foreground italic">{details.tagline}</p>
          ) : (
            !details &&
            loading && (
              <p className="mb-1.5 text-sm" aria-hidden="true">
                <Skeleton className="inline-block h-3.5 w-1/2 align-middle" />
                {'​'}
              </p>
            )
          )}
          {movie.overview && (
            <p className="text-sm leading-relaxed md:text-[15px]">{movie.overview}</p>
          )}
          <Director details={details} loading={loading} />
        </div>
        <StreamingProviders providers={details?.streamingProviders} loading={loading} />
        <CastList cast={details?.cast} loading={loading} />

        {loadError}
      </div>
    </div>
  )
}

type SectionProps = { details?: Details; loading: boolean }

function MetaLine({ year, details, loading }: SectionProps & { year: string }) {
  if (!details && loading)
    return (
      <>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-16" />
      </>
    )

  const parts = [
    { key: 'year', node: year },
    { key: 'runtime', node: details?.runtime && formatRuntime(details.runtime) },
    {
      key: 'certification',
      node: details?.certification && (
        <Badge variant="outline" className="h-4 rounded-sm px-1 py-2 text-[11px]">
          {details.certification}
        </Badge>
      ),
    },
  ].filter((part) => part.node)

  return (
    <>
      <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {parts.map(({ key, node }, i) => (
          <Fragment key={key}>
            {i > 0 && <span aria-hidden="true">·</span>}
            {node}
          </Fragment>
        ))}
      </div>
      {!!details?.genres.length && (
        <p className="text-sm text-muted-foreground">
          {details.genres.map((genre) => genre.name).join(', ')}
        </p>
      )}
      {!!details?.voteAverage && (
        <div className="flex items-center gap-1 text-sm">
          <StarIcon className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span className="sr-only">TMDB rating</span>
          {details.voteAverage.toFixed(1)}
          <span className="pt-0.5 text-xs text-muted-foreground" aria-hidden="true">
            TMDB
          </span>
        </div>
      )}
    </>
  )
}

function tagPath(slug: string) {
  const language = slug === 'anime' ? 'all' : undefined
  return `/discover?${filtersToSearchParams({ tags: [slug], language })}`
}

function Tags({ details }: { details?: Details }) {
  if (!details?.tags.length) return null

  return (
    <div className="flex flex-wrap gap-1.5">
      {details.tags.map(({ slug, label }) => (
        <Badge
          key={slug}
          variant="outline"
          className="h-7 [a]:hover:text-foreground"
          render={<Link to={tagPath(slug)} />}
        >
          <TagIcon data-icon="inline-start" aria-hidden />
          {label}
        </Badge>
      ))}
    </div>
  )
}

function Director({ details, loading }: SectionProps) {
  if (!details && !loading) return null
  if (!details) {
    return (
      <p className="mt-2.5 text-[13px]" aria-hidden="true">
        <Skeleton className="inline-block h-3.5 w-40 align-middle" />
        {'​'}
      </p>
    )
  }
  if (!details.director) return null

  return (
    <p className="mt-2.5 text-[13px] text-muted-foreground">
      Directed by <span className="font-medium text-foreground">{details.director}</span>
    </p>
  )
}

function HeaderSkeleton({ Title, loading }: { Title: TitleComponent; loading: boolean }) {
  return (
    <div>
      <div className="h-49 bg-muted mask-b-from-35% md:h-75" />
      <div className={headerClassName}>
        <Skeleton className={`${posterClassName} aspect-2/3 ${loading ? '' : 'animate-none'}`} />
        <div className={titleColumnClassName}>
          <div className={titleStackClassName}>
            <Title className="sr-only">{loading ? 'Loading movie' : "Couldn't load movie"}</Title>
            {loading && (
              <>
                <Skeleton className="h-6 w-3/4 md:h-8" />
                <Skeleton className="h-4 w-32" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LoadError({ onRetry, retrying }: { onRetry: () => void; retrying: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border p-4 text-sm">
      <CircleAlertIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <p role="alert" className="flex-1">
        Couldn't load details
      </p>
      <Button variant="outline" onClick={onRetry} disabled={retrying}>
        Retry
      </Button>
    </div>
  )
}

function formatRuntime(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return hours ? `${hours}h ${rest}m` : `${rest}m`
}

function MovieBackdrop({ backdropPath }: { backdropPath: string | null }) {
  const [imageFailed, setImageFailed] = useState(false)
  const src = (size: number) => `https://image.tmdb.org/t/p/w${size}${backdropPath}`

  return (
    <div className="h-49 overflow-hidden bg-muted mask-b-from-35% md:h-75">
      {backdropPath && !imageFailed && (
        <img
          className="size-full object-cover object-top"
          src={src(780)}
          srcSet={`${src(780)} 780w, ${src(1280)} 1280w`}
          sizes="(min-width:768px) 768px, 100vw"
          alt=""
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  )
}
