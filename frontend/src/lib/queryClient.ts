import { QueryClient } from '@tanstack/react-query'
import axios from 'axios'

export const queryClient = new QueryClient({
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
