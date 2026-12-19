import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import HorizontalScroller from '@/components/layout/HorizontalScroller'
import AddToListButton from '@/components/lists/AddToListButton'
import MovieCard from '@/components/movies/MovieCard'
import { useInfiniteMovies } from '@/hooks/useInfiniteMovies'
import type { DiscoverPreset } from '@/lib/discoverPresets'
import { filtersToSearchParams } from '@/lib/movieFilterParams'

export default function PresetRow({ preset }: { preset: DiscoverPreset }) {
  const { query } = useInfiniteMovies(preset.filters)
  const movies = query.data?.pages[0].results
  const to = { pathname: '/discover', search: filtersToSearchParams(preset.filters).toString() }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">
        <Link to={to} className="inline-flex items-center gap-1">
          {preset.title}
          <ChevronRight className="size-5" />
        </Link>
      </h2>
      {movies && (
        <HorizontalScroller>
          <ul className="flex gap-3">
            {movies.map((movie) => (
              <li key={movie.id} className="w-32 shrink-0 md:w-40">
                <MovieCard movie={movie} action={<AddToListButton movie={movie} />} />
              </li>
            ))}
          </ul>
        </HorizontalScroller>
      )}
    </section>
  )
}
