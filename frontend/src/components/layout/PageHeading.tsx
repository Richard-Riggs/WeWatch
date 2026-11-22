import { cn } from 'cn'

type Props = {
  title: string
  description?: string
  className?: string
}

export default function PageHeading({ title, description, className }: Props) {
  return (
    <div className={cn('flex flex-col gap-1 text-center xl:gap-4', className)}>
      <h1 className="font-heading text-3xl font-semibold tracking-tight xl:text-5xl">{title}</h1>
      {description && (
        <div className="text-balance text-muted-foreground sm:text-lg">{description}</div>
      )}
    </div>
  )
}
