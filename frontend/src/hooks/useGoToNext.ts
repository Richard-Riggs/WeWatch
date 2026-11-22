import { useNavigate, useSearchParams } from 'react-router'
import { safeNext } from '@/lib/auth'

export function useGoToNext() {
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'))
  const navigate = useNavigate()

  return () => {
    navigate(next, { replace: true })
  }
}
