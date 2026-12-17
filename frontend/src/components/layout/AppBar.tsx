import { Link } from 'react-router'
import { accountNavItem, mainNavItems } from '@/components/layout/navItems'
import { buttonVariants } from '@/components/ui/button'
import { cn } from 'cn'
import { useSession } from '@/hooks/useSession'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import AppBarShell from '@/components/layout/AppBarShell'
import Logo from '@/components/layout/Logo'
import NavItemLink from '@/components/layout/NavItemLink'

const linkButtonClasses = buttonVariants({ variant: 'ghost', size: 'lg' })
const navLinkClasses = cn(linkButtonClasses, 'aria-[current=page]:bg-muted')

export default function AppBar() {
  const { isPending, isAuthenticated } = useSession()
  const { loginPath, signupPath } = useAuthLinks()
  return (
    <AppBarShell>
      <Link to="/" className="mr-4">
        <Logo />
      </Link>
      <nav className="hidden gap-2 md:flex" aria-label="Main">
        {mainNavItems.map((item) => (
          <NavItemLink key={item.to} item={item} className={navLinkClasses}>
            {item.label}
          </NavItemLink>
        ))}
      </nav>
      <div className={cn('ml-auto gap-2', isPending ? 'hidden' : 'flex')}>
        {isAuthenticated ? (
          <NavItemLink
            item={accountNavItem}
            className={cn(navLinkClasses, 'hidden animate-in duration-300 fade-in md:inline-flex')}
          >
            {accountNavItem.label}
          </NavItemLink>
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
    </AppBarShell>
  )
}
