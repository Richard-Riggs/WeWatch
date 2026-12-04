// Mirrors Tailwind v4's default breakpoints; keep in sync with any @theme overrides in index.css.
export const breakpoints = {
  sm: '40rem',
  md: '48rem',
  lg: '64rem',
  xl: '80rem',
  '2xl': '96rem',
} as const

export type Breakpoint = keyof typeof breakpoints
