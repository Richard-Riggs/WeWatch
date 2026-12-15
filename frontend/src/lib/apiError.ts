export type FieldErrors = Record<string, string[]>

export type ErrorBody = {
  error?: string
  errors?: FieldErrors
}

const defaultErrorMessages: Record<number, string> = {
  401: 'Your session has ended. Log in again.',
  403: "You don't have permission to do that.",
  404: "That couldn't be found. It may have been deleted.",
  422: 'Invalid input data. Check the submitted fields and try again.',
  429: 'Too many requests. Try again later.',
}

const fallbackErrorMessage = 'Something went wrong. Please try again.'
const networkErrorMessage = 'Check your connection and try again.'

export class ApiError extends Error {
  status: number
  fieldErrors: FieldErrors

  constructor(status: number, message?: string, fieldErrors: FieldErrors = {}) {
    super(message ?? defaultErrorMessages[status] ?? fallbackErrorMessage)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export function getErrorMessage(error: Error, overrides: Record<number, string> = {}) {
  if (!(error instanceof ApiError)) return networkErrorMessage
  if (overrides[error.status]) return overrides[error.status]
  if (error.status === 422) {
    const { base, ...fields } = error.fieldErrors
    return base?.[0] ?? Object.values(fields)[0]?.[0] ?? error.message
  }
  return error.message
}

export const isNotFound = (error: unknown) => error instanceof ApiError && error.status === 404
