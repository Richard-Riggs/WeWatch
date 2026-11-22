import { useLocation } from 'react-router'
import { safeNext } from '@/lib/auth'

const authPaths = ['/login', '/signup']

export function useAuthLinks() {
  const { pathname, search } = useLocation()
  const returnPath = authPaths.includes(pathname)
    ? safeNext(new URLSearchParams(search).get('next'))
    : pathname + search

  const withReturn = (path: string) =>
    returnPath === '/' ? path : `${path}?next=${encodeURIComponent(returnPath)}`

  return { loginPath: withReturn('/login'), signupPath: withReturn('/signup') }
}
