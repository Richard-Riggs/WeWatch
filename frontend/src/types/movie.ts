import type { Tag } from '@/types/tag'
import type { Genre } from '@/types/genre'
import type { WatchProvider } from '@/types/watchProvider'

export type Movie = {
  id: number
  title: string
  posterPath: string | null
  backdropPath: string | null
  releaseDate: string
  overview: string
  genreIds: number[]
}

export type CastMember = {
  id: number
  name: string
  character: string
  profilePath: string | null
}

export type MovieDetails = Omit<Movie, 'genreIds'> & {
  tagline: string
  runtime: number | null
  voteAverage: number
  certification: string | null
  director: string | null
  genres: Genre[]
  tags: Tag[]
  cast: CastMember[]
  streamingProviders: WatchProvider[]
}
