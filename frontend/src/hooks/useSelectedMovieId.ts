import { useLocation, useNavigate, useSearchParams } from 'react-router'

type DetailsState = { movieDetailsOpened?: boolean } | null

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

  const openDetails = (id: number) =>
    setSearchParams((prev) => paramsWithMovie(prev, id), {
      state: { movieDetailsOpened: true },
      preventScrollReset: true,
    })

  const closeDetails = () => {
    if ((location.state as DetailsState)?.movieDetailsOpened) navigate(-1)
    else
      setSearchParams((prev) => paramsWithMovie(prev, undefined), {
        replace: true,
        preventScrollReset: true,
      })
  }

  return { movieId, openDetails, closeDetails }
}
