export function safeNext(value: string | null) {
  return value?.startsWith('/') && !['/', '\\'].includes(value[1]) ? value : '/'
}
