import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/lib/api'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry network failures and 5xx up to 3 times (the default).
      retry: (failureCount, error) => {
        return !(error instanceof ApiError && error.status < 500) && failureCount < 3
      },
    },
  },
})
