export type Movie = {
  id: number
  title: string
  posterPath: string | null
  backdropPath: string | null
  releaseDate: string
  overview: string
  genreIds: number[]
}
