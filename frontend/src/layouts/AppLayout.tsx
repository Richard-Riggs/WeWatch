import { ViewTransition } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import AppBar from '@/components/layout/AppBar'
import BottomNav from '@/components/layout/BottomNav'
import MainShell from '@/components/layout/MainShell'
import { useRedirectOnUnauthorized } from '@/hooks/useRedirectOnUnauthorized'

export default function AppLayout() {
  useRedirectOnUnauthorized()
  const { pathname } = useLocation()

  return (
    <div className="relative flex min-h-dvh flex-col items-center">
      <AppBar />
      {/* Keyed so only page changes fade, not search param changes like filters */}
      <ViewTransition key={pathname} default="none" enter="auto" exit="auto">
        <MainShell className="pb-clear-bottom-nav">
          <Outlet />
        </MainShell>
      </ViewTransition>
      <BottomNav />
      <ScrollRestoration />
    </div>
  )
}
