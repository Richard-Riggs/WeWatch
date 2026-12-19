import { ArrowRight, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, type To } from 'react-router'
import HorizontalScroller from '@/components/layout/HorizontalScroller'
import AddToListButton from '@/components/lists/AddToListButton'
import MovieCard, { MovieCardSkeleton } from '@/components/movies/MovieCard'
import { useInfiniteMovies } from '@/hooks/useInfiniteMovies'
import { useOnVisible } from '@/hooks/useOnVisible'
import type { DiscoverPreset } from '@/lib/discoverPresets'
import { filtersToSearchParams } from '@/lib/movieFilterParams'

export default function PresetRow({ preset }: { preset: DiscoverPreset }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useOnVisible(ref, () => setVisible(true), { enabled: !visible })
  const { query } = useInfiniteMovies(preset.filters, { enabled: visible })
  const movies = query.data?.pages[0].results
  const to = { pathname: '/discover', search: filtersToSearchParams(preset.filters).toString() }

  if (movies?.length === 0 || (!movies && query.isError)) return null

  return (
    <section ref={ref} className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">
        <Link to={to} className="inline-flex items-center gap-1">
          {preset.title}
          <ChevronRight className="size-5" />
        </Link>
      </h2>
      <HorizontalScroller
        className="@container -mx-4 [--cols:2.3] [--scroller-fade:0px] [--w:calc((100cqw-(var(--cols)+0.7)*--spacing(3))/var(--cols))] sm:[--cols:3.3] md:mx-0 md:[--cols:4.3] md:[--scroller-fade:--spacing(2)] lg:[--cols:5.3] xl:[--cols:6.3]"
        viewportClassName="snap-x snap-mandatory scroll-pl-[calc(var(--w)*0.15+--spacing(3))] px-4 md:px-0"
      >
        <ul className="flex gap-3">
          {movies ? (
            <>
              {movies.map((movie) => (
                <li key={movie.id} className="w-(--w) shrink-0 snap-start">
                  <MovieCard movie={movie} action={<AddToListButton movie={movie} />} />
                </li>
              ))}
              <li className="w-(--w) shrink-0 snap-start">
                <SeeAllTile to={to} title={preset.title} />
              </li>
            </>
          ) : (
            Array.from({ length: 7 }, (_, i) => (
              <li key={i} className="w-(--w) shrink-0 snap-start">
                <MovieCardSkeleton />
              </li>
            ))
          )}
        </ul>
      </HorizontalScroller>
    </section>
  )
}

function SeeAllTile({ to, title }: { to: To; title: string }) {
  return (
    <Link
      to={to}
      aria-label={`See all ${title}`}
      className="flex aspect-2/3 items-center justify-center gap-1 rounded-md border border-dashed border-foreground/20 text-sm text-muted-foreground hover:border-foreground/40 hover:text-foreground"
    >
      See all
      <ArrowRight className="size-4" />
    </Link>
  )
}
