import { useQuery } from '@tanstack/react-query'
import { tagsQuery } from '@/queries/tagsQuery'

export function useTags() {
  const query = useQuery(tagsQuery)
  const { data } = query
  return {
    tags: data?.tags,
    query,
  }
}
