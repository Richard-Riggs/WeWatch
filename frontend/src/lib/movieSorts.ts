export const movieSorts = ['popularity', 'rating', 'release_date'] as const
export type MovieSort = (typeof movieSorts)[number]

export const movieSortLabels: Record<MovieSort, string> = {
  popularity: 'Popular',
  rating: 'Top Rated',
  release_date: 'Newest',
}

export const isMovieSort = (value: unknown): value is MovieSort =>
  movieSorts.includes(value as MovieSort)
