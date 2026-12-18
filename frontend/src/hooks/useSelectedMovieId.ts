import { useLocation, useNavigate, useSearchParams } from 'react-router'
import type { Movie } from '@/types/movie'

// The clicked movie rides along in history state, so the details can show it while they load
type DetailsState = { movieDetailsOpened?: boolean; movie?: Movie } | null

const paramsWithMovie = (prev: URLSearchParams, id: number | undefined) => {
  const params = new URLSearchParams(prev)
  if (id === undefined) params.delete('movie')
  else params.set('movie', String(id))
  return params
}

export function useSelectedMovieId() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()

  const id = Number(searchParams.get('movie'))
  const movieId = Number.isInteger(id) && id > 0 ? id : undefined
  const state = location.state as DetailsState
  const movie = state?.movie?.id === movieId ? state?.movie : undefined

  const openDetails = (movie: Movie) =>
    setSearchParams((prev) => paramsWithMovie(prev, movie.id), {
      state: { movieDetailsOpened: true, movie } satisfies DetailsState,
      preventScrollReset: true,
    })

  const closeDetails = () => {
    if (state?.movieDetailsOpened) navigate(-1)
    else
      setSearchParams((prev) => paramsWithMovie(prev, undefined), {
        replace: true,
        preventScrollReset: true,
      })
  }

  return { movieId, movie, openDetails, closeDetails }
}
