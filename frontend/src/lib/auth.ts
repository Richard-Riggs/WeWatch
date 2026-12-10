import type { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/lib/apiError'
import { sessionQuery } from '@/queries/sessionQuery'
import type { User } from '@/types/user'

export function safeNext(value: string | null) {
  return value?.startsWith('/') && !['/', '\\'].includes(value[1]) ? value : '/'
}

export function authErrorMessage(error: unknown) {
  if (error instanceof ApiError && [401, 429].includes(error.status)) return error.message
  return 'Something went wrong. Please try again.'
}

const queryKeysToKeep = ['session', 'movies', 'genres']

export function setSessionUser(queryClient: QueryClient, user: User | null) {
  queryClient.removeQueries({
    predicate: (query) => !queryKeysToKeep.includes(String(query.queryKey[0])),
  })
  queryClient.setQueryData(sessionQuery.queryKey, user)
}
