import type { MovieFilters } from '@/queries/moviesQuery'

export type DiscoverPreset = { title: string; filters: MovieFilters }

export const discoverPresets: DiscoverPreset[] = [
  { title: 'New on Netflix', filters: { providerIds: [8], sort: 'release_date' } },
]
