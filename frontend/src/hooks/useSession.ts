import { useQuery } from '@tanstack/react-query'
import { sessionQuery } from '@/queries/sessionQuery'

export function useSession() {
  const { data, isPending } = useQuery(sessionQuery)
  const user = data ?? null
  const isAuthenticated = Boolean(user)

  return {
    user,
    isPending,
    isAuthenticated,
  }
}
