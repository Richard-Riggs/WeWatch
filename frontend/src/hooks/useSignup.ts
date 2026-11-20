import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { sessionQuery } from '@/queries/sessionQuery'
import type { User } from '@/types/user'

export type SignupInput = {
  emailAddress: string
  password: string
  passwordConfirmation?: string
}

export function useSignup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: SignupInput) => api.post<{ user: User }>('/registration', input),
    onSuccess: ({ user }) => queryClient.setQueryData(sessionQuery.queryKey, user),
  })
}
