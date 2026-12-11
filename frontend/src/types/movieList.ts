export type MovieList = {
  id: number
  name: string
  updatedAt: string
  lastAddedAt: string | null // null when the list is empty
  movieCount: number
  movieIds: number[]
  posterPaths: string[]
}

export const MAX_MOVIES_PER_LIST = 20 // mirrors MovieList::MAX_MOVIES
