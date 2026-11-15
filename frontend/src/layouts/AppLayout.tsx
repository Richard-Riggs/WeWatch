import { Outlet } from 'react-router'
import AppBar from '@/components/layout/AppBar'
import BottomNav from '@/components/layout/BottomNav'

export default function AppLayout() {
  // Placeholder until the session is fetched from the API.
  const isAuthenticated = false

  return (
    <div className="relative flex min-h-dvh flex-col items-center">
      <AppBar isAuthenticated={isAuthenticated} />
      <main className="w-full max-w-7xl px-4 pt-6 pb-clear-bottom-nav md:px-6 md:py-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
