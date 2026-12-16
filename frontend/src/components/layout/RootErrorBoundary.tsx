import { useEffect } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router'
import * as Sentry from '@sentry/react'
import PageHeading from '@/components/layout/PageHeading'
import { Button } from '@/components/ui/button'
import Logo from '@/components/layout/Logo'
import AppBarShell from '@/components/layout/AppBarShell'
import MainShell from '@/components/layout/MainShell'

export default function RootErrorBoundary() {
  const error = useRouteError()

  useEffect(() => {
    if (!isRouteErrorResponse(error)) Sentry.captureException(error)
  }, [error])

  const errorMessage = navigator.onLine
    ? 'It looks like something went wrong. Such is life, eh?'
    : "It looks like you're offline. Come back after you've reconnected."

  return (
    <div className="flex min-h-dvh flex-col items-center">
      <AppBarShell>
        <Logo />
      </AppBarShell>
      <MainShell>
        <PageHeading
          className="mt-[6vh] md:mt-[12vh]"
          title="Oh dear."
          description={errorMessage}
        />
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button className="w-full sm:w-auto" onClick={() => window.location.reload()}>
            Try again
          </Button>
          <Button className="w-full sm:w-auto" variant="outline" render={<a href="/"></a>}>
            Go home
          </Button>
        </div>
      </MainShell>
    </div>
  )
}
