import { queryOptions } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { DiscoverPreset } from '@/types/discoverPreset'

export const discoverPresetsQuery = queryOptions({
  queryKey: ['discoverPresets'],
  queryFn: () => api.get<{ discoverPresets: DiscoverPreset[] }>('/discover_presets'),
  staleTime: 60 * 60_000,
})
