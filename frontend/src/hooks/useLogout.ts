import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '@/lib/api'
import { sessionQuery } from '@/queries/sessionQuery'

export function useLogout() {
  const queryClient = useQueryClient()
  const clearSession = () => queryClient.setQueryData(sessionQuery.queryKey, null)

  return useMutation({
    mutationFn: () => api.delete('/session'),
    onSuccess: clearSession,
    onError: (error) => {
      if (error instanceof ApiError && error.status === 401) clearSession()
    },
  })
}
