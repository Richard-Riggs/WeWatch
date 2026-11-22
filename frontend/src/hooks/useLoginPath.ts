import { useLocation } from 'react-router'

export function useLoginPath() {
  const { pathname, search } = useLocation()
  return `/login?next=${encodeURIComponent(pathname + search)}`
}
