import { useQuery } from '@tanstack/react-query'
import { sessionQuery } from '@/queries/session'

export function useSession() {
  const { data, isPending } = useQuery(sessionQuery)
  return { user: data ?? null, isPending }
}
