import { Link } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'
import { buttonVariants } from '@/components/ui/button'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useSession } from '@/hooks/useSession'

export default function HomePage() {
  const { isPending, isAuthenticated } = useSession()
  const { loginPath } = useAuthLinks()
  if (isPending) return null

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6">
      <PageHeading
        title="WeWatch"
        description="Find movies, build watchlists and vote on what to watch together."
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
  )
}
