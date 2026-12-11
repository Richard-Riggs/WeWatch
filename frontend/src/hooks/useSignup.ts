import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { setSessionUser } from '@/lib/auth'
import type { User } from '@/types/user'

export type SignupInput = {
  emailAddress: string
  password: string
}

export function useSignup() {
  const queryClient = useQueryClient()

  return useMutation({
    // Validation errors (422) displays in form
    meta: { errorToast: { skipStatuses: [422] } },
    mutationFn: (input: SignupInput) => api.post<{ user: User }>('/registration', input),
    onSuccess: ({ user }) => setSessionUser(queryClient, user),
  })
}
