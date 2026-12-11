import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { toast } from '@/components/ui/toast'
import { ApiError, getErrorMessage } from '@/lib/apiError'
import { setSessionUser } from '@/lib/auth'

declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: {
      ignoreUnauthorized?: boolean
    }
    mutationMeta: {
      ignoreUnauthorized?: boolean
      errorToast?:
        | boolean
        | {
            title?: string
            messages?: Record<number, string>
            skipStatuses?: number[]
          }
    }
  }
}

function handleUnauthorized(error: Error, meta?: { ignoreUnauthorized?: boolean }) {
  if (error instanceof ApiError && error.status === 401 && !meta?.ignoreUnauthorized) {
    setSessionUser(queryClient, null)
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => handleUnauthorized(error, query.meta),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      handleUnauthorized(error, mutation.meta)

      const errorToast = mutation.meta?.errorToast
      if (!errorToast) return

      const options = errorToast === true ? {} : errorToast
      if (error instanceof ApiError && options.skipStatuses?.includes(error.status)) return

      toast.add({
        type: 'error',
        title: options.title,
        description: getErrorMessage(error, options.messages),
      })
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => {
        const isNetworkError = axios.isAxiosError(error) && !error.response
        return isNetworkError && failureCount < 2
      },
    },
  },
})
