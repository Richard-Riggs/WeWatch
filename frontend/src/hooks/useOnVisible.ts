import { type RefObject, useEffect, useEffectEvent } from 'react'

type Options = {
  rootMargin?: string
  enabled?: boolean
}

export function useOnVisible(
  ref: RefObject<Element | null>,
  onVisible: () => void,
  { rootMargin = '400px', enabled = true }: Options = {}
) {
  const handleVisible = useEffectEvent(onVisible)

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) handleVisible()
      },
      { rootMargin }
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [ref, rootMargin, enabled])
}
