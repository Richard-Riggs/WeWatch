import type { ReactNode } from 'react'
import { Link, matchPath, useLocation } from 'react-router'
import type { NavItem } from '@/components/layout/navItems'

type Props = {
  item: NavItem
  className?: string
  children: ReactNode
}

export default function NavItemLink({ item, className, children }: Props) {
  const { pathname } = useLocation()
  const isActive = matchPath({ path: item.to, end: item.to === '/' }, pathname) !== null

  return (
    <Link to={item.to} aria-current={isActive ? 'page' : undefined} className={className}>
      {children}
    </Link>
  )
}
