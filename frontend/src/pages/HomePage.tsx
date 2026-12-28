import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'
import Wordmark from '@/components/layout/Wordmark'
import MovieDetailsModal from '@/components/movies/MovieDetailsModal'
import PresetRow, { PresetRowSkeleton } from '@/components/movies/PresetRow'
import { buttonVariants } from '@/components/ui/button'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useDiscoverPresets } from '@/hooks/useDiscoverPresets'
import { useOnVisible } from '@/hooks/useOnVisible'
import { useSession } from '@/hooks/useSession'

const INITIAL_ROWS = 3
const ROWS_PER_BATCH = 2

// Keyed by history entry so going back restores enough rows for the scroll position.
const rowCounts = new Map<string, number>()

export default function HomePage() {
  const { isPending, isAuthenticated } = useSession()
  const { loginPath } = useAuthLinks()
  const { presets, query } = useDiscoverPresets()
  const { key: locationKey } = useLocation()
  const [rowCount, setRowCount] = useState(() => rowCounts.get(locationKey) ?? INITIAL_ROWS)

  useEffect(() => {
    rowCounts.set(locationKey, rowCount)
  }, [locationKey, rowCount])

  if (isPending) return null

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="mx-auto mb-[4vh] flex max-w-lg flex-col items-center gap-6">
        <PageHeading
          variant="hero"
          className="mt-[4vh] md:mt-[6vh]"
          title={
            <Wordmark className="mb-4 inline-block text-6xl font-light tracking-normal md:text-7xl" />
          }
          description="Find something to watch together."
        />
        {isAuthenticated ? (
          <div className="flex gap-3">
            <Link to="/lists" className={buttonVariants({ size: 'lg' })}>
              Your watchlists
            </Link>
            <Link to="/discover" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Discover
            </Link>
          </div>
        ) : (
          <Link to={loginPath} className={buttonVariants({ size: 'lg' })}>
            Log in
          </Link>
        )}
      </div>
      {query.isPending &&
        Array.from({ length: INITIAL_ROWS }, (_, i) => <PresetRowSkeleton key={i} />)}
      {presets?.slice(0, rowCount).map((preset) => (
        <PresetRow key={preset.title} preset={preset} />
      ))}
      {presets && rowCount < presets.length && (
        <LoadMoreMarker
          key={rowCount}
          onVisible={() => setRowCount((count) => count + ROWS_PER_BATCH)}
        />
      )}
      <MovieDetailsModal />
    </div>
  )
}

function LoadMoreMarker({ onVisible }: { onVisible: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useOnVisible(ref, onVisible)
  return <div ref={ref} aria-hidden />
}
