import { cn } from 'cn'
import { useState } from 'react'

type Props = {
  logoPath: string
  className?: string
}

export default function ServiceLogo({ logoPath, className }: Props) {
  const [imageFailed, setImageFailed] = useState(false)

  if (imageFailed) return <span className={cn('rounded-sm bg-muted', className)} aria-hidden />

  return (
    <img
      src={`https://image.tmdb.org/t/p/w92${logoPath}`}
      alt=""
      className={cn('rounded-sm object-cover', className)}
      onError={() => setImageFailed(true)}
    />
  )
}
