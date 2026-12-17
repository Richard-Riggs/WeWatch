import { createBrowserRouter } from 'react-router'
import * as Sentry from '@sentry/react'
import HomePage from '@/pages/HomePage'
import AppLayout from '@/layouts/AppLayout'
import NotFoundPage from '@/pages/NotFoundPage'
import LoginPage from '@/pages/LoginPage'
import AccountPage from '@/pages/AccountPage'
import SignupPage from '@/pages/SignupPage'
import { requireAuth } from '@/router/middleware/requireAuth'
import { guestOnly } from '@/router/middleware/guestOnly'
import FullPageLoader from '@/components/layout/FullPageLoader'
import RootErrorBoundary from '@/components/layout/RootErrorBoundary'
import DiscoverPage from '@/pages/DiscoverPage'
import ListPage from '@/pages/ListPage'
import ListsPage from '@/pages/ListsPage'

const sentryCreateBrowserRouter = Sentry.wrapCreateBrowserRouter(createBrowserRouter)

export const router = sentryCreateBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    HydrateFallback: FullPageLoader,
    ErrorBoundary: RootErrorBoundary,
    children: [
      { index: true, Component: HomePage },
      { path: 'account', Component: AccountPage, middleware: [requireAuth] },
      { path: 'discover', Component: DiscoverPage },
      { path: 'lists', Component: ListsPage, middleware: [requireAuth] },
      { path: 'lists/:id', Component: ListPage, middleware: [requireAuth] },
      { path: 'login', Component: LoginPage, middleware: [guestOnly] },
      { path: 'signup', Component: SignupPage, middleware: [guestOnly] },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
