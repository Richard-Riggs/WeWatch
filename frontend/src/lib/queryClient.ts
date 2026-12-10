import { MutationCache, QueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { toast } from '@/components/ui/toast'
import { ApiError, getErrorMessage } from '@/lib/apiError'

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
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

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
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
