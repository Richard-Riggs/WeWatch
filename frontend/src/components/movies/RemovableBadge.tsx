import { cn } from 'cn'
import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

type Props = {
  label: string
  icon?: React.ReactNode
  onRemove: () => void
  className?: string
}

export default function RemovableBadge({ label, icon, onRemove, className }: Props) {
  return (
    <Badge variant="outline" className={cn('h-7 gap-1.5 pr-0.5 text-foreground', className)}>
      {icon}
      {label}
      <button
        type="button"
        aria-label={`Remove ${label}`}
        onClick={onRemove}
        className="flex size-6 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <X className="size-3" />
      </button>
    </Badge>
  )
}
