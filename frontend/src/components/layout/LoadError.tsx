import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

type Props = {
  message: string
  onRetry: () => void
  retrying: boolean
}

export default function LoadError({ message, onRetry, retrying }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <p className="text-muted-foreground">{message}</p>
      <Button variant="outline" disabled={retrying} onClick={onRetry}>
        {retrying && <Spinner data-icon="inline-start" />}
        Retry
      </Button>
    </div>
  )
}
