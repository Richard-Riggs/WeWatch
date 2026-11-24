import { Spinner } from '@/components/ui/spinner'

export default function FullPageLoader() {
  return (
    <div className="flex min-h-dvh animate-in items-center justify-center delay-200 duration-300 fill-mode-backwards fade-in">
      <Spinner className="size-8 text-muted-foreground" />
    </div>
  )
}
