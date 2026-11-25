import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useMovies } from '@/hooks/useMovies'

type Status = {
  status: string
  time: string
}

function HomePage() {
  const [status, setStatus] = useState<Status | null>(null)
  const [error, setError] = useState<string | null>(null)
  const test = useMovies(1)

  useEffect(() => {
    // Aborts the request if the component unmounts (StrictMode does this once in dev).
    const controller = new AbortController()

    fetch('/api/status', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<Status>
      })
      .then(setStatus)
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : String(err))
      })

    return () => controller.abort()
  }, [])

  return (
    <section id="center" style={{ minHeight: '150dvh' }}>
      <h1>WeWatch</h1>
      {error && <p>API error: {error}</p>}
      {!error && !status && <p>Checking API…</p>}
      {status && (
        <p>
          API is <strong>{status.status}</strong> as of {new Date(status.time).toLocaleTimeString()}
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
          <CardAction>
            <Button variant="link">Sign up</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Button>Hello World</Button>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button className="w-full" variant="outline" size="lg">
            Hello World
          </Button>
        </CardFooter>
      </Card>
    </section>
  )
}

export default HomePage
