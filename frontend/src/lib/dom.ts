// iOS Safari scrolls toward a stuck sticky element's unstuck position on focus.
export function autoFocusWithoutScroll(el: HTMLInputElement | null) {
  if (!el) return
  const onTouchStart = (e: TouchEvent) => {
    if (document.activeElement === el) return
    e.preventDefault()
    el.focus({ preventScroll: true })
  }
  el.focus({ preventScroll: true })
  el.addEventListener('touchstart', onTouchStart, { passive: false })
  return () => el.removeEventListener('touchstart', onTouchStart)
}

export function blurActiveElement() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
}
