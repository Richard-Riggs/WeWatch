import { queryOptions } from '@tanstack/react-query'
import { api, ApiError } from '@/lib/api'
import type { User } from '@/types/user'

export const sessionQuery = queryOptions({
  queryKey: ['session'],
  queryFn: async (): Promise<User | null> => {
    try {
      const { user } = await api.get<{ user: User }>('/session')
      return user
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null
      throw error
    }
  },
  staleTime: 5 * 60 * 1000, // TODO: make global default?
})
