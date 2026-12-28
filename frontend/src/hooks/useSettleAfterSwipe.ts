import { type RefObject, useEffect } from 'react'
import { minBy } from 'es-toolkit'

// CSS scroll snapping cuts swipe momentum short, so on touch screens align the nearest item once scrolling stops.
export function useSettleAfterSwipe(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const viewport = ref.current
    if (!viewport || !enabled) return

    const settle = () => {
      if (window.matchMedia('(pointer: fine)').matches) return

      const { scrollLeft, scrollWidth, clientWidth } = viewport
      if (scrollLeft <= 1 || scrollLeft >= scrollWidth - clientWidth - 1) return

      const start =
        viewport.getBoundingClientRect().left +
        (parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0)
      const offsets = Array.from(
        viewport.querySelectorAll('li'),
        (item) => item.getBoundingClientRect().left - start
      )
      const offset = minBy(offsets, Math.abs)
      if (offset !== undefined && Math.abs(offset) > 1) viewport.scrollBy({ left: offset })
    }

    viewport.addEventListener('scrollend', settle)
    return () => viewport.removeEventListener('scrollend', settle)
  }, [ref, enabled])
}
