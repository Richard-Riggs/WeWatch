import { useState, type ComponentType, type ReactNode } from 'react'
import type { Movie } from '@/types/movie'
import MoviePoster from '@/components/movies/MoviePoster'

type Props = {
  movie: Movie
  Title: ComponentType<{ className?: string; children?: ReactNode }>
}

export default function MovieDetails({ movie, Title }: Props) {
  const year = movie.releaseDate.split('-')[0]

  return (
    <div>
      <MovieBackdrop backdropPath={movie.backdropPath} />
      <div className="relative -mt-18 flex items-start gap-3.5 px-4 md:-mt-30 md:gap-6 md:px-8">
        <MoviePoster
          posterPath={movie.posterPath}
          className="w-24 shrink-0 shadow-lg md:w-40"
          sizes="(min-width:768px) 160px, 96px"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-20 md:gap-2.5 md:pt-32">
          <Title className="text-[22px] leading-tight font-bold md:text-3xl">{movie.title}</Title>
          {year && <div className="text-sm text-muted-foreground">{year}</div>}
        </div>
      </div>
      {movie.overview && (
        <p className="px-4 pt-4 pb-6 text-sm leading-relaxed md:px-8 md:pt-6 md:pb-8 md:text-[15px]">
          {movie.overview}
        </p>
      )}
    </div>
  )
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
