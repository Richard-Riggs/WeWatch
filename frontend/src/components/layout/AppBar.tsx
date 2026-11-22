import { Link, NavLink } from 'react-router'
import { Clapperboard } from 'lucide-react'
import { accountNavItem, mainNavItems } from '@/components/layout/navItems'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useSession } from '@/hooks/useSession'
import { useAuthLinks } from '@/hooks/useAuthLinks'

const linkButtonClasses = buttonVariants({ variant: 'ghost', size: 'lg' })
const navLinkClasses = cn(linkButtonClasses, 'aria-[current=page]:bg-muted')

export default function AppBar() {
  const { isPending, isAuthenticated } = useSession()
  const { loginPath, signupPath } = useAuthLinks()
  return (
    <header className="sticky top-0 z-40 flex w-full justify-center border-b bg-background/80 backdrop-blur-md">
      <div className="flex h-14 w-full max-w-7xl items-center gap-4 px-4 md:h-16 md:px-6">
        <Link to="/" className="mr-4 flex items-center gap-2 text-xl font-semibold">
          <Clapperboard className="size-6" />
          WeWatch
        </Link>
        <nav className="hidden gap-2 md:flex" aria-label="Main">
          {mainNavItems.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navLinkClasses}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className={cn('ml-auto gap-2', isPending ? 'hidden' : 'flex')}>
          {isAuthenticated ? (
            <NavLink
              to={accountNavItem.to}
              className={cn(
                navLinkClasses,
                'hidden animate-in duration-300 fade-in md:inline-flex'
              )}
            >
              {accountNavItem.label}
            </NavLink>
          ) : (
            <div className="flex animate-in gap-2 duration-300 fade-in">
              <Link to={loginPath} className={linkButtonClasses}>
                Log in
              </Link>
              <Link
                to={signupPath}
                className={cn(buttonVariants({ size: 'lg' }), 'hidden md:inline-flex')}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
