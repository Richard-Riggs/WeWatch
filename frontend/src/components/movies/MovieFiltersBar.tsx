import { useMovieFilters } from '@/hooks/useMovieFilters'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ArrowUpDown, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { cn } from 'cn'
import { Form } from '@base-ui/react'
import { blurActiveElement, dismissKeyboardOnSwipe, preventFocusScrollOnTouch } from '@/lib/dom'
import { movieSortLabels } from '@/lib/movieSorts'
import { activeFilterCount, type MovieFilters } from '@/queries/moviesQuery'
import HorizontalScroller from '@/components/layout/HorizontalScroller'
import GenreToggleGroup from '@/components/movies/GenreToggleGroup'
import MovieFiltersSheet from '@/components/movies/MovieFiltersSheet'
import SortMenu from '@/components/movies/SortMenu'

const barButtonClassName =
  'h-10 outline-1 -outline-offset-1 outline-muted-foreground/30 outline-solid max-md:w-10 max-md:px-0 md:pl-2'

export default function MovieFiltersBar() {
  const { filters, setFilters } = useMovieFilters()
  const filterCount = activeFilterCount(filters)
  const sortLabel = movieSortLabels[filters.sort ?? 'popularity']

  // Keeps the last count on the badge while it animates out
  const [badgeCount, setBadgeCount] = useState(filterCount)
  if (filterCount > 0 && filterCount !== badgeCount) setBadgeCount(filterCount)

  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const searchInputCallbackRef = useCallback((el: HTMLInputElement | null) => {
    searchInputRef.current = el
    const cleanups = [preventFocusScrollOnTouch(el), dismissKeyboardOnSwipe(el)]
    return () => cleanups.forEach((cleanup) => cleanup?.())
  }, [])

  const [isSearch, setIsSearch] = useState(typeof filters.query !== 'undefined')
  const [filtersBeforeSearch, setFiltersBeforeSearch] = useState<MovieFilters>({})
  const toggleIsSearch = () => {
    const newIsSearchVal = !isSearch
    if (newIsSearchVal) {
      setFiltersBeforeSearch(filters)
    } else if (filters.query !== undefined) {
      setFilters(filtersBeforeSearch)
    }

    setSearchVal('')
    // Commit now so the input is no longer inert, then focus it during the tap (iOS only
    // opens the keyboard for focus inside a user gesture).
    // eslint-disable-next-line @eslint-react/dom-no-flush-sync -- focus must happen in this event
    flushSync(() => setIsSearch(newIsSearchVal))
    if (newIsSearchVal) searchInputRef.current?.focus({ preventScroll: true })
  }

  const [searchVal, setSearchVal] = useState(filters?.query ?? '')

  // Sync with the URL on back/forward
  const [prevQuery, setPrevQuery] = useState(filters.query)
  if (filters.query !== prevQuery) {
    setPrevQuery(filters.query)
    setIsSearch(filters.query !== undefined)
    setSearchVal(filters.query ?? '')
  }

  // Focuses the search input after clear
  const clearSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
    setSearchVal('')
    e.currentTarget
      .closest('[data-slot=input-group]')
      ?.querySelector('input')
      ?.focus({ preventScroll: true })
  }
  const searchToggleRef = useRef<HTMLButtonElement>(null)
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Escape') return
    e.preventDefault()
    toggleIsSearch()
    searchToggleRef.current?.focus()
  }
  const handleSearchSubmit = () => {
    if (!searchVal) return
    blurActiveElement()
    setFilters({ query: searchVal })
  }

  const handleGenresChange = (genreIds: number[]) => {
    setFilters({ ...filters, query: undefined, genreIds })
  }

  return (
    <div className="sticky top-14 z-30 -mx-4 -mt-6 mb-2 bg-background/80 p-2 px-4 backdrop-blur-lg md:top-16 md:-mx-6 md:-mt-8 md:px-6 xl:-mx-3 xl:rounded-b-xl xl:border-t-0 xl:px-3">
      <div className="flex items-center gap-2">
        <div
          className={cn(
            'grid flex-1 items-center transition-[grid-template-columns] duration-300 ease-in-out motion-reduce:transition-none',
            isSearch ? 'grid-cols-[0fr_1fr]' : 'grid-cols-[1fr_0fr]'
          )}
        >
          <div
            className={cn(
              '-m-1 flex min-w-0 items-center gap-2 overflow-hidden p-1 transition-opacity duration-300 motion-reduce:transition-none',
              isSearch && 'opacity-0'
            )}
            inert={isSearch}
          >
            <HorizontalScroller className="-m-1 flex-1" viewportClassName="p-1">
              <GenreToggleGroup value={filters.genreIds ?? []} onValueChange={handleGenresChange} />
            </HorizontalScroller>

            <SortMenu
              trigger={
                <Button
                  variant="secondary"
                  size="lg"
                  className={barButtonClassName}
                  aria-label={`Sort: ${sortLabel}`}
                >
                  <ArrowUpDown className="size-5" />
                  <span className="max-md:hidden">{sortLabel}</span>
                </Button>
              }
            />

            <MovieFiltersSheet
              trigger={
                <Button
                  variant="secondary"
                  size="lg"
                  className={cn(barButtonClassName, 'relative')}
                >
                  <SlidersHorizontal className="size-5" />
                  <span className="sr-only md:not-sr-only">Filters</span>
                  <span
                    aria-hidden={filterCount === 0}
                    className={cn(
                      'absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground transition-all duration-200',
                      filterCount > 0
                        ? 'visible opacity-100'
                        : 'invisible opacity-0 motion-safe:scale-50'
                    )}
                  >
                    {badgeCount}
                    <span className="sr-only"> active</span>
                  </span>
                </Button>
              }
            />
          </div>
          <div
            className={cn(
              '-m-1 min-w-0 overflow-hidden p-1 transition-opacity duration-300 motion-reduce:transition-none',
              !isSearch && 'opacity-0'
            )}
            inert={!isSearch}
          >
            <Form onFormSubmit={handleSearchSubmit}>
              <InputGroup className="h-10">
                <InputGroupInput
                  ref={searchInputCallbackRef}
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  type="search"
                  placeholder="Search..."
                  className="[&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchVal && (
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      size="icon-sm"
                      aria-label="Clear search"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={clearSearch}
                    >
                      <X />
                    </InputGroupButton>
                  </InputGroupAddon>
                )}
              </InputGroup>
            </Form>
          </div>
        </div>

        <Toggle
          ref={searchToggleRef}
          variant="secondary"
          size="lg"
          className={barButtonClassName}
          pressed={isSearch}
          onPressedChange={toggleIsSearch}
        >
          {isSearch ? <SearchX className="size-5" /> : <Search className="size-5" />}
          <span className="max-md:sr-only">{isSearch ? 'Cancel' : 'Search'}</span>
        </Toggle>
      </div>
    </div>
  )
}
