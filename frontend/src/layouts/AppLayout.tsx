import { Outlet, ScrollRestoration } from 'react-router'
import AppBar from '@/components/layout/AppBar'
import BottomNav from '@/components/layout/BottomNav'
import MainShell from '@/components/layout/MainShell'

export default function AppLayout() {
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
