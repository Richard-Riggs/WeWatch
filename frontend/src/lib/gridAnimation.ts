import type { AutoAnimationPlugin } from '@formkit/auto-animate'

// auto-animate's built-in remove animation also scrolls the page, which fights useAnimatedHeight.
// A plugin skips that scrolling. Plugins also skip the reduced-motion check, so it's done here.
export const gridAnimation: AutoAnimationPlugin = (el, action, oldCoords, newCoords) => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  const options: KeyframeEffectOptions = { duration: reduceMotion ? 0 : 250, easing: 'ease-out' }

  if (action === 'add') {
    return new KeyframeEffect(
      el,
      [
        { opacity: 0, transform: 'scale(0.98)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      options
    )
  }
  if (action === 'remove') {
    return new KeyframeEffect(
      el,
      [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0.98)' },
      ],
      options
    )
  }
  // For 'remain', auto-animate passes the old position first
  const dx = (oldCoords?.left ?? 0) - (newCoords?.left ?? 0)
  const dy = (oldCoords?.top ?? 0) - (newCoords?.top ?? 0)
  return new KeyframeEffect(
    el,
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    options
  )
}
