import { ApiError } from '@/lib/api'

export function safeNext(value: string | null) {
  return value?.startsWith('/') && !['/', '\\'].includes(value[1]) ? value : '/'
}

export function authErrorMessage(error: unknown) {
  if (error instanceof ApiError && [401, 429].includes(error.status)) return error.message
  return 'Something went wrong. Please try again.'
}
