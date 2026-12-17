import { accountNavItem, mainNavItems } from '@/components/layout/navItems'
import NavItemLink from '@/components/layout/NavItemLink'

export default function BottomNav() {
  // Signed out, the app bar shows "Log in" instead of an Account tab.
  const navItems = [...mainNavItems, accountNavItem]

  return (
    <nav
      className="fixed bottom-0 z-40 w-full border-t bg-background pb-safe [view-transition-name:bottom-nav] md:hidden"
      aria-label="Main"
    >
      <ul className="flex h-bottom-nav">
        {navItems.map((item) => (
          <li key={item.to} className="flex flex-1">
            <NavItemLink
              item={item}
              className="flex w-full flex-col items-center justify-center gap-1 text-xs text-muted-foreground aria-[current=page]:text-foreground"
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </NavItemLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
