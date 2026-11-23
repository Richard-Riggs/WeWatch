import { redirect, type MiddlewareFunction } from 'react-router'
import { queryClient } from '@/lib/queryClient'
import { sessionQuery } from '@/queries/sessionQuery'
import { safeNext } from '@/lib/auth'

export const guestOnly: MiddlewareFunction = async ({ url }) => {
  const user = await queryClient.query(sessionQuery)
  if (user === null) return

  throw redirect(safeNext(url.searchParams.get('next')))
}
