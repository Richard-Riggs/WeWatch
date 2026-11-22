import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '@/lib/api'
import { sessionQuery } from '@/queries/sessionQuery'

export function useLogout() {
  const queryClient = useQueryClient()
  const clearSession = () => queryClient.setQueryData(sessionQuery.queryKey, null)

  return useMutation({
    mutationFn: async () => {
      try {
        await api.delete('/session')
      } catch (error) {
        if (!(error instanceof ApiError && error.status === 401)) throw error
      }
    },
    onSuccess: clearSession,
  })
}
