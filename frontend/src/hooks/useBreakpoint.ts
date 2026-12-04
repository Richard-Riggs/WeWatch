import { breakpoints, type Breakpoint } from '@/lib/breakpoints'
import { useMediaQuery } from '@/hooks/useMediaQuery'

// True at or above the breakpoint.
export function useBreakpoint(breakpoint: Breakpoint) {
  return useMediaQuery(`(min-width: ${breakpoints[breakpoint]})`)
}
