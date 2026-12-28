import { useRef } from 'react'
import { ScrollArea } from '@base-ui/react/scroll-area'
import { cn } from 'cn'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSettleAfterSwipe } from '@/hooks/useSettleAfterSwipe'

type Props = {
  children: React.ReactNode
  className?: string
  viewportClassName?: string
  settleAfterSwipe?: boolean
}

export default function HorizontalScroller({
  children,
  className,
  viewportClassName,
  settleAfterSwipe = false,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null)
  useSettleAfterSwipe(viewportRef, settleAfterSwipe)

  const scroll = (direction: -1 | 1) => {
    const viewport = viewportRef.current
    viewport?.scrollBy({ left: direction * viewport.clientWidth * 0.8 })
  }

  return (
    <ScrollArea.Root className={cn('group/scroller relative min-w-0', className)}>
      {/* Set --scroller-fade on the root to override the fade width */}
      {/* Masking the viewport itself makes iOS Safari drop the content during view transitions */}
      <div className="scroll-fade-x transition-[--scroll-fade-s,--scroll-fade-e] duration-200 [--fade:var(--scroller-fade,--spacing(10))] group-data-overflow-x-end/scroller:[--scroll-fade-e:var(--fade)] group-data-overflow-x-start/scroller:[--scroll-fade-s:var(--fade)] pointer-fine:[--fade:var(--scroller-fade,--spacing(18))]">
        <ScrollArea.Viewport
          ref={viewportRef}
          tabIndex={-1}
          className={cn('motion-safe:scroll-smooth', viewportClassName)}
        >
          <ScrollArea.Content>{children}</ScrollArea.Content>
        </ScrollArea.Viewport>
      </div>
      <ScrollButton
        className="left-1 group-data-overflow-x-start/scroller:visible group-data-overflow-x-start/scroller:scale-100 group-data-overflow-x-start/scroller:opacity-100"
        onClick={() => scroll(-1)}
      >
        <ChevronLeft />
      </ScrollButton>
      <ScrollButton
        className="right-1 group-data-overflow-x-end/scroller:visible group-data-overflow-x-end/scroller:scale-100 group-data-overflow-x-end/scroller:opacity-100"
        onClick={() => scroll(1)}
      >
        <ChevronRight />
      </ScrollButton>
    </ScrollArea.Root>
  )
}

// Mouse only: keyboards and screen readers can already reach the content.
function ScrollButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="secondary"
      size="icon-sm"
      tabIndex={-1}
      aria-hidden
      className={cn(
        'invisible absolute inset-y-0 my-auto hidden rounded-full opacity-0 shadow-md outline-1 -outline-offset-1 outline-muted-foreground/30 duration-200 outline-solid motion-safe:scale-50 pointer-fine:flex',
        className
      )}
      {...props}
    />
  )
}
