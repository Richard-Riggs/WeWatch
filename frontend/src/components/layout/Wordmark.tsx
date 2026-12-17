import { cn } from 'cn'

export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-logo uppercase', className)}>
      <span className="text-[1.25em]">W</span>e<span className="text-[1.25em]">W</span>atch
    </span>
  )
}
