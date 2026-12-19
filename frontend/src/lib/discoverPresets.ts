import type { MovieFilters } from '@/queries/moviesQuery'

export type DiscoverPreset = { title: string; filters: MovieFilters }

export const discoverPresets: DiscoverPreset[] = [
  { title: 'Popular right now', filters: {} },
  { title: 'New on Netflix', filters: { providerIds: [8], sort: 'release_date' } },
  { title: 'Top rated', filters: { sort: 'rating' } },
  { title: 'Popular horror', filters: { genreIds: [27] } },
  { title: 'Comedy', filters: { genreIds: [35] } },
  { title: 'New on Disney+', filters: { providerIds: [337], sort: 'release_date' } },
]
