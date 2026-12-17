import { useCallback } from 'react'

// Shrinks the wrapper smoothly so the page doesn't jump when its content gets shorter
export function useAnimatedHeight({ duration = 250 }: { duration?: number } = {}) {
  return useCallback(
    (wrapper: HTMLDivElement | null) => {
      const content = wrapper?.firstElementChild
      if (!wrapper || !content) return

      const observer = new ResizeObserver(() => {
        const height = content.getBoundingClientRect().height
        const shrinking = height < wrapper.offsetHeight
        const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
        wrapper.style.transition =
          shrinking && !reduceMotion ? `height ${duration}ms ease-out 250ms` : 'none'
        wrapper.style.height = `${height}px`
      })
      observer.observe(content)
      return () => observer.disconnect()
    },
    [duration]
  )
}
