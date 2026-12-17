import { House, ListVideo, type LucideIcon, Search, User } from 'lucide-react'

export type NavItem = { to: string; label: string; icon: LucideIcon }

export const mainNavItems: NavItem[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/lists', label: 'Watchlists', icon: ListVideo },
  { to: '/discover', label: 'Discover', icon: Search },
]

export const accountNavItem: NavItem = {
  to: '/account',
  label: 'Account',
  icon: User,
}
