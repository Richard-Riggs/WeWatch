import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { setSessionUser } from '@/lib/auth'
import type { User } from '@/types/user'

export type LoginInput = {
  emailAddress: string
  password: string
}

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { errorToast: true, ignoreUnauthorized: true },
    mutationFn: (input: LoginInput) => api.post<{ user: User }>('/session', input),
    onSuccess: ({ user }) => setSessionUser(queryClient, user),
  })
}
