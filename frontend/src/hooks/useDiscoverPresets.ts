import { useQuery } from '@tanstack/react-query'
import { discoverPresetsQuery } from '@/queries/discoverPresetsQuery'

export function useDiscoverPresets() {
  const query = useQuery(discoverPresetsQuery)
  const { data } = query
  return {
    presets: data?.discoverPresets,
    query,
  }
}
