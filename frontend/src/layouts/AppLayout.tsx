import { Outlet, ScrollRestoration } from 'react-router'
import AppBar from '@/components/layout/AppBar'
import BottomNav from '@/components/layout/BottomNav'
import MainShell from '@/components/layout/MainShell'
import { useRedirectOnUnauthorized } from '@/hooks/useRedirectOnUnauthorized'

export default function AppLayout() {
  useRedirectOnUnauthorized()

  return (
    <div className="relative flex min-h-dvh flex-col items-center">
      <AppBar />
      <MainShell className="pb-clear-bottom-nav">
        <Outlet />
      </MainShell>
      <BottomNav />
      <ScrollRestoration />
    </div>
  )
}
