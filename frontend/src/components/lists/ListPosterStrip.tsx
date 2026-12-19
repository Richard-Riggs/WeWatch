import { cn } from 'cn'
import MoviePoster from '@/components/movies/MoviePoster'
import { Skeleton } from '@/components/ui/skeleton'

// Same columns as MovieGrid
const posterStripClassName =
  'grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
const MAX_SLOTS = 6
const slotVisibility = ['', '', 'max-sm:hidden', 'max-md:hidden', 'max-lg:hidden', 'max-xl:hidden']
// The "+N" goes on the last slot showing at each width
const overlays = [
  { slots: 2, className: 'sm:hidden' },
  { slots: 3, className: 'max-sm:hidden md:hidden' },
  { slots: 4, className: 'max-md:hidden lg:hidden' },
  { slots: 5, className: 'max-lg:hidden xl:hidden' },
  { slots: 6, className: 'max-xl:hidden' },
]

type Props = {
  posterPaths: (string | null)[]
  movieCount: number
}

export default function ListPosterStrip({ posterPaths, movieCount }: Props) {
  return (
    <div className={posterStripClassName}>
      {Array.from({ length: MAX_SLOTS }, (_, i) =>
        i < movieCount ? (
          <div key={i} className={cn('relative', slotVisibility[i])}>
            <MoviePoster
              posterPath={posterPaths[i] ?? null}
              sizes="(min-width: 48rem) 192px, 50vw"
            />
            {overlays
              .filter(({ slots }) => i === slots - 1 && movieCount > slots)
              .map(({ slots, className }) => (
                <MoreOverlay key={slots} count={movieCount - i} className={className} />
              ))}
          </div>
        ) : (
          <div
            key={i}
            className={cn(
              'aspect-2/3 rounded-md border border-dashed border-foreground/15',
              slotVisibility[i]
            )}
          />
        )
      )}
    </div>
  )
}

export function ListPosterStripSkeleton() {
  return (
    <div className={posterStripClassName}>
      {Array.from({ length: MAX_SLOTS }, (_, i) => (
        <Skeleton key={i} className={cn('aspect-2/3', slotVisibility[i])} />
      ))}
    </div>
  )
}

function MoreOverlay({ count, className }: { count: number; className?: string }) {
  return (
    <div
      className={cn(
        'absolute inset-0 flex items-center justify-center rounded-md bg-black/60 text-xl font-semibold',
        className
      )}
    >
      +{count}
    </div>
  )
}
