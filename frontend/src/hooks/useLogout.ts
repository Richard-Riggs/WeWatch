import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { ApiError } from '@/lib/apiError'
import { setSessionUser } from '@/lib/auth'

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { errorToast: { title: "Couldn't log out" } },
    mutationFn: async () => {
      try {
        await api.delete('/session')
      } catch (error) {
        if (!(error instanceof ApiError && error.status === 401)) throw error
      }
    },
    onSuccess: () => setSessionUser(queryClient, null),
  })
}
