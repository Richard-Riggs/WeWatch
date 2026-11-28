import axios from 'axios'
import { toCamelCaseKeys, toSnakeCaseKeys } from 'es-toolkit'

export type FieldErrors = Record<string, string[]>

type ErrorBody = {
  error?: string
  errors?: FieldErrors
}

export class ApiError extends Error {
  status: number
  fieldErrors: FieldErrors

  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

const client = axios.create({
  baseURL: '/api',
  headers: { Accept: 'application/json' },
  // Rails sets a readable CSRF-TOKEN cookie; axios copies it into the header on same-origin requests.
  xsrfCookieName: 'CSRF-TOKEN',
  xsrfHeaderName: 'X-CSRF-Token',
})

client.interceptors.request.use((config) => {
  // Convert request data to snake case before sending request
  if (config.data !== undefined) config.data = toSnakeCaseKeys(config.data)
  if (config.params !== undefined) config.params = toSnakeCaseKeys(config.params)
  return config
})

client.interceptors.response.use(
  (response) => {
    // Convert response data to camel case
    response.data = response.data === '' ? undefined : toCamelCaseKeys(response.data)
    return response
  },
  (error: unknown) => {
    // Errors thrown here cause requests to be retried.
    if (!axios.isAxiosError(error) || !error.response) throw error

    const { status, data } = error.response
    const body: ErrorBody = typeof data === 'object' && data !== null ? toCamelCaseKeys(data) : {}
    throw new ApiError(status, body.error ?? 'Something went wrong. Please try again.', body.errors)
  }
)

export const api = {
  get: <T>(path: string, params: object = {}) =>
    client.get<T>(path, { params }).then((r) => r.data),
  post: <T>(path: string, body?: unknown) => client.post<T>(path, body).then((r) => r.data),
  put: <T>(path: string, body?: unknown) => client.put<T>(path, body).then((r) => r.data),
  patch: <T>(path: string, body?: unknown) => client.patch<T>(path, body).then((r) => r.data),
  delete: <T = void>(path: string) => client.delete<T>(path).then((r) => r.data),
}
