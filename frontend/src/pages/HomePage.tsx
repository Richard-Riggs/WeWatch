import { Link } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'
import Wordmark from '@/components/layout/Wordmark'
import MovieDetailsModal from '@/components/movies/MovieDetailsModal'
import PresetRow, { PresetRowSkeleton } from '@/components/movies/PresetRow'
import { buttonVariants } from '@/components/ui/button'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useDiscoverPresets } from '@/hooks/useDiscoverPresets'
import { useSession } from '@/hooks/useSession'

export default function HomePage() {
  const { isPending, isAuthenticated } = useSession()
  const { loginPath } = useAuthLinks()
  const { presets, query } = useDiscoverPresets()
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
      {query.isPending && Array.from({ length: 3 }, (_, i) => <PresetRowSkeleton key={i} />)}
      {presets?.map((preset) => (
        <PresetRow key={preset.title} preset={preset} />
      ))}
      <MovieDetailsModal />
    </div>
  )
}
