import type { Movie } from '@/types/movie'

export type MovieList = {
  id: number
  name: string
  updatedAt: string
  lastAddedAt: string | null // null when the list is empty
  movieCount: number
  movieIds: number[]
  posterPaths: (string | null)[]
}

export const MAX_MOVIES_PER_LIST = 20 // mirrors MovieList::MAX_MOVIES

export type MovieListItem = {
  id: number
  createdAt: string
  movie: Movie & { runtime: number | null }
}

export type MovieListDetail = Omit<MovieList, 'posterPaths'> & { items: MovieListItem[] }
