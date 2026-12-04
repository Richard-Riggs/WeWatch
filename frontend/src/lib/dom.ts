// iOS Safari scrolls toward a stuck sticky element's unstuck position on focus.
// Use as a ref callback; pair with `el.focus({ preventScroll: true })` for programmatic focus.
export function preventFocusScrollOnTouch(el: HTMLInputElement | null) {
  if (!el) return
  const onTouchStart = (e: TouchEvent) => {
    if (document.activeElement === el) return
    e.preventDefault()
    el.focus({ preventScroll: true })
  }
  el.addEventListener('touchstart', onTouchStart, { passive: false })
  return () => el.removeEventListener('touchstart', onTouchStart)
}

export function blurActiveElement() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
}

// Closes the iOS keyboard on the first swipe and swallows that swipe, so the page doesn't
// scroll while the keyboard closes (Safari can leave sticky bars flickering otherwise).
// The non-passive listener is only attached while the input is focused.
export function dismissKeyboardOnSwipe(el: HTMLInputElement | null) {
  if (!el) return
  let swallowing = false

  const onTouchMove = (e: TouchEvent) => {
    if (!swallowing && (document.activeElement !== el || el.contains(e.target as Node))) return
    swallowing = true
    e.preventDefault()
    el.blur()
  }
  const onTouchEnd = () => {
    swallowing = false
    if (document.activeElement !== el) stop()
  }
  const start = () => {
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('touchend', onTouchEnd)
    document.addEventListener('touchcancel', onTouchEnd)
  }
  const stop = () => {
    document.removeEventListener('touchmove', onTouchMove)
    document.removeEventListener('touchend', onTouchEnd)
    document.removeEventListener('touchcancel', onTouchEnd)
  }
  const onBlur = () => {
    if (!swallowing) stop()
  }

  el.addEventListener('focus', start)
  el.addEventListener('blur', onBlur)
  return () => {
    stop()
    el.removeEventListener('focus', start)
    el.removeEventListener('blur', onBlur)
  }
}
