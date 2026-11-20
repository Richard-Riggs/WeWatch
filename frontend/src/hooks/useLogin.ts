import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { sessionQuery } from '@/queries/sessionQuery'
import type { User } from '@/types/user'

export type LoginInput = {
  emailAddress: string
  password: string
}

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: LoginInput) => api.post<{ user: User }>('/session', input),
    onSuccess: ({ user }) => queryClient.setQueryData(sessionQuery.queryKey, user),
  })
}
