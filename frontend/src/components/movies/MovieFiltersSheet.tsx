import { cn } from 'cn'
import { Fragment, useState } from 'react'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import type { MovieFilters } from '@/queries/moviesQuery'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { FieldLegend, FieldSet } from '@/components/ui/field'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import GenreToggleGroup, { chipClassName } from '@/components/movies/GenreToggleGroup'
import ServiceToggleGroup from '@/components/movies/ServiceToggleGroup'
import TagField from '@/components/movies/TagField'
import { movieLanguages } from '@/lib/movieLanguages'
import { isMovieSort, type MovieSort } from '@/lib/movieSorts'

const sortOptions: { value: MovieSort; label: string }[] = [
  { value: 'popularity', label: 'Popular' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'release_date', label: 'Newest' },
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

  const handleTagsChange = (tags: string[]) => {
    const addedAnime = tags.includes('anime') && !draft.tags?.includes('anime')
    const language = addedAnime ? (draft.language ?? 'all') : draft.language
    setDraft({ ...draft, tags, language })
  }

  const handleSortChange = ([value]: string[]) => {
    if (!isMovieSort(value)) return
    setDraft({ ...draft, sort: value === 'popularity' ? undefined : value })
  }

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target
    setDraft({ ...draft, language: value === 'en' ? undefined : value })
  }

  const applyFilters = () => {
    setFilters({
      genreIds: draft.genreIds,
      language: draft.language,
      providerIds: draft.providerIds,
      sort: draft.sort,
      tags: draft.tags,
    })
    setOpen(false)
  }

  const fields = (
    <>
      <FieldSet>
        <FieldLegend>Tags</FieldLegend>
        <TagField value={draft.tags ?? []} onValueChange={handleTagsChange} />
      </FieldSet>

      <FieldSet>
        <FieldLegend>Sort by</FieldLegend>
        <ToggleGroup
          variant="outline"
          spacing={0}
          aria-label="Sort by"
          value={[draft.sort ?? 'popularity']}
          onValueChange={handleSortChange}
          className="w-full"
        >
          {sortOptions.map(({ value, label }) => (
            <ToggleGroupItem key={value} value={value} className={cn('flex-1', chipClassName)}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Streaming on</FieldLegend>
        <ServiceToggleGroup
          value={draft.providerIds ?? []}
          onValueChange={(providerIds) => setDraft({ ...draft, providerIds })}
          className="flex-wrap"
        />
      </FieldSet>

      <FieldSet>
        <FieldLegend>Language</FieldLegend>
        <NativeSelect
          aria-label="Language"
          value={draft.language ?? 'en'}
          onChange={handleLanguageChange}
          className="w-full"
        >
          {movieLanguages.map(({ code, name }) => (
            <Fragment key={code}>
              <NativeSelectOption value={code}>{name}</NativeSelectOption>
              {code === 'all' && <hr />}
            </Fragment>
          ))}
        </NativeSelect>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Genre</FieldLegend>
        <GenreToggleGroup
          value={draft.genreIds ?? []}
          onValueChange={(genreIds) => setDraft({ ...draft, genreIds })}
          className="flex-wrap"
        />
      </FieldSet>
    </>
  )
  const actions = (
    <>
      <Button variant="outline" size="lg" className="flex-1" onClick={() => setDraft({})}>
        Reset
      </Button>
      <Button size="lg" className="flex-1" onClick={applyFilters}>
        Show results
      </Button>
    </>
  )

  if (isDesktop) {
    return (
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetTrigger render={trigger} />
        <SheetContent className="duration-300 data-ending-style:opacity-100 data-starting-style:opacity-100 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full">
          <SheetHeader className="border-b">
            <SheetTitle className="text-xl font-semibold">Discover Filters</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 overflow-y-auto px-4">{fields}</div>
          <SheetFooter className="flex-row border-t pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
            {actions}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Drawer showSwipeHandle open={open} onOpenChange={handleOpenChange}>
      <DrawerTrigger render={trigger} />
      <DrawerContent className="[--bleed:100dvh]">
        <DrawerHeader className="border-b pb-4 group-data-[swipe-axis=y]/drawer-popup:text-left">
          <DrawerTitle className="text-lg font-semibold">Discover Filters</DrawerTitle>
        </DrawerHeader>
        <div className="flex min-h-0 flex-col gap-6 overflow-y-auto p-4">{fields}</div>
        <DrawerFooter className="flex-row border-t pt-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
          {actions}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
