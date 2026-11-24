import { cn } from 'cn'

type Props = {
  children?: React.ReactNode
  className?: string
}
export default function MainShell({ children, className }: Props) {
  return (
    <main className={cn('w-full max-w-7xl px-4 py-6 md:px-6 md:py-8', className)}>{children}</main>
  )
}
