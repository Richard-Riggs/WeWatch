import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

type Status = {
  status: string
  time: string
}

function App() {
  const [status, setStatus] = useState<Status | null>(null)
  const [error, setError] = useState<string | null>(null)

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
    <section id="center">
      <h1>WeWatch</h1>
      {error && <p>API error: {error}</p>}
      {!error && !status && <p>Checking API…</p>}
      {status && (
        <p>
          API is <strong>{status.status}</strong> as of{' '}
          {new Date(status.time).toLocaleTimeString()}
        </p>
      )}

      <Button>Hello World</Button>
    </section>
  )
}

export default App
