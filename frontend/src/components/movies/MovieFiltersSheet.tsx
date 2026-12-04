import { useState } from 'react'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { isMovieSort, type MovieFilters, type MovieSort } from '@/queries/moviesQuery'
import { Button } from '@/components/ui/button'
import { FieldLegend, FieldSet } from '@/components/ui/field'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import GenreToggleGroup from '@/components/movies/GenreToggleGroup'

const sortOptions: { value: MovieSort; label: string }[] = [
  { value: 'popularity', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'release_date', label: 'Newest' },
  { value: 'title', label: 'Title (A–Z)' },
]

type Props = {
  trigger: React.ReactElement
}

export default function MovieFiltersSheet({ trigger }: Props) {
  const { filters, setFilters } = useMovieFilters()
  const isDesktop = useBreakpoint('md')

  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<MovieFilters>(filters)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setDraft(filters)
    setOpen(nextOpen)
  }

  const handleSortChange = (value: unknown) => {
    if (!isMovieSort(value)) return
    setDraft({ ...draft, sort: value === 'popularity' ? undefined : value })
  }

  const applyFilters = () => {
    setFilters({ genreIds: draft.genreIds, sort: draft.sort })
    setOpen(false)
  }

  return (
    <>
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetTrigger render={trigger} />
        <SheetContent
          side={isDesktop ? 'right' : 'bottom'}
          className="duration-300 data-ending-style:opacity-100 data-starting-style:opacity-100 data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:rounded-t-xl data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full"
        >
          <SheetHeader className="border-b">
            <SheetTitle className="text-xl font-semibold">Discover Filters</SheetTitle>
          </SheetHeader>

          <div className="flex flex-col gap-6 overflow-y-auto px-4">
            <FieldSet>
              <FieldLegend>Sort by</FieldLegend>
              <RadioGroup value={draft.sort ?? 'popularity'} onValueChange={handleSortChange}>
                {sortOptions.map(({ value, label }) => (
                  <Label key={value} className="gap-3 py-1 text-sm font-normal">
                    <RadioGroupItem value={value} className="size-5" />
                    {label}
                  </Label>
                ))}
              </RadioGroup>
            </FieldSet>

            <FieldSet>
              <FieldLegend>Genre</FieldLegend>
              <GenreToggleGroup
                value={draft.genreIds ?? []}
                onValueChange={(genreIds) => setDraft({ ...draft, genreIds })}
                className="flex-wrap"
              />
            </FieldSet>
          </div>

          <SheetFooter className="flex-row pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
            <Button variant="outline" size="lg" className="flex-1" onClick={() => setDraft({})}>
              Reset
            </Button>
            <Button size="lg" className="flex-1" onClick={applyFilters}>
              Show results
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
