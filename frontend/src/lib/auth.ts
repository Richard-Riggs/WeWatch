import type { QueryClient } from '@tanstack/react-query'
import { sessionQuery } from '@/queries/sessionQuery'
import type { User } from '@/types/user'

export function safeNext(value: string | null) {
  return value?.startsWith('/') && !['/', '\\'].includes(value[1]) ? value : '/'
}

const queryKeysToKeep = ['session', 'movies', 'genres']

export function setSessionUser(queryClient: QueryClient, user: User | null) {
  queryClient.removeQueries({
    predicate: (query) => !queryKeysToKeep.includes(String(query.queryKey[0])),
  })
  queryClient.setQueryData(sessionQuery.queryKey, user)
}
