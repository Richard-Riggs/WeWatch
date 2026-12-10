import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { ApiError } from '@/lib/apiError'

// The 401 redirect is set up here and not in queryClient in order to avoid circular dependency.
// Currently the router depends on queryClient (e.g., the requireAuth middleware), and adding
// useNavigate to queryClient would make it depend on the router. 'handleUnauthorized' remains
// in queryClient to ensure cache clearing occurs immediately.
export function useRedirectOnUnauthorized() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { loginPath } = useAuthLinks()

  useEffect(
    () =>
      queryClient.getMutationCache().subscribe((event) => {
        if (event.type !== 'updated' || event.action.type !== 'error') return

        const { error } = event.action
        const isUnauthorized = error instanceof ApiError && error.status === 401
        if (isUnauthorized && !event.mutation.meta?.ignoreUnauthorized) navigate(loginPath)
      }),
    [queryClient, navigate, loginPath]
  )
}
