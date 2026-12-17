import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const pageHeadingVariants = cva('flex flex-col gap-1 xl:gap-4', {
  variants: {
    variant: {
      hero: 'mt-[6vh] text-center md:mt-[12vh]',
      page: 'text-left',
    },
  },
  defaultVariants: { variant: 'page' },
})

type Props = VariantProps<typeof pageHeadingVariants> & {
  title: ReactNode
  description?: string
  className?: string
}

export default function PageHeading({ title, description, variant, className }: Props) {
  return (
    <div className={cn(pageHeadingVariants({ variant }), className)}>
      <h1 className="font-heading text-3xl font-semibold tracking-tight xl:text-5xl">{title}</h1>
      {description && (
        <div className="text-balance text-muted-foreground sm:text-lg">{description}</div>
      )}
    </div>
  )
}
