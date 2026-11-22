import { useNavigate, useSearchParams } from 'react-router'
import { safeNext } from '@/lib/auth'

export function useNext() {
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'))
  const navigate = useNavigate()

  const goToNext = () => navigate(next, { replace: true })

  return { next, goToNext }
}
