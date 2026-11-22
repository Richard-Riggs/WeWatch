import { createBrowserRouter } from 'react-router'
import HomePage from '@/pages/HomePage'
import AppLayout from '@/layouts/AppLayout'
import NotFoundPage from '@/pages/NotFoundPage'
import LoginPage from '@/pages/LoginPage'
import AccountPage from '@/pages/AccountPage'
import SignupPage from '@/pages/SignupPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'account', Component: AccountPage },
      { path: 'login', Component: LoginPage },
      { path: 'signup', Component: SignupPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
