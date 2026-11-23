import { redirect, type MiddlewareFunction } from 'react-router'
import { queryClient } from '@/lib/queryClient'
import { sessionQuery } from '@/queries/sessionQuery'

export const requireAuth: MiddlewareFunction = async ({ url }) => {
  const user = await queryClient.query(sessionQuery)
  if (user) return

  const next = encodeURIComponent(url.pathname + url.search)
  throw redirect(`/login?next=${next}`)
}
