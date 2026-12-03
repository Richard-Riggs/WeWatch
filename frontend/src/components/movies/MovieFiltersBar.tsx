import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { useRef, useState } from 'react'
import { Form } from '@base-ui/react'
import { autoFocusWithoutScroll, blurActiveElement } from '@/lib/dom'
import type { MovieFilters } from '@/queries/moviesQuery'

export default function MovieFiltersBar() {
  const { genres } = useGenres()
  const { filters, setFilters } = useMovieFilters()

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
    setIsSearch(newIsSearchVal)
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

  const selectedGenres = filters.genreIds?.map(String) ?? []
  const handleGenresChange = (value: string[]) => {
    setFilters({ ...filters, query: undefined, genreIds: value.map(Number) })
  }

  return (
    <div className="sticky top-14 z-30 -mx-4 -mt-6 mb-2 bg-card/80 p-2 px-4 backdrop-blur-lg md:top-16 md:-mx-6 md:-mt-8 md:px-6 xl:rounded-b-xl xl:border xl:border-t-0">
      <div className="flex items-center gap-2">
        {isSearch ? (
          <Form onFormSubmit={handleSearchSubmit} className="flex-1">
            <InputGroup className="h-9">
              <InputGroupInput
                ref={autoFocusWithoutScroll}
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
        ) : (
          <>
            <div className="-m-1 min-w-0 flex-1 scroll-fade-x [scrollbar-width:none] overflow-x-auto p-1">
              <ToggleGroup
                variant="outline"
                size="sm"
                aria-label="Genres"
                value={selectedGenres}
                onValueChange={handleGenresChange}
              >
                {genres?.map((genre) => (
                  <ToggleGroupItem
                    key={genre.id}
                    value={String(genre.id)}
                    className="aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/80"
                  >
                    {genre.name}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <Button
              variant="secondary"
              size="lg"
              className="outline-1 -outline-offset-1 outline-muted-foreground/30 outline-solid max-md:w-9 max-md:px-0 md:pl-2"
            >
              <SlidersHorizontal className="size-5" />
              <span className="sr-only md:not-sr-only">Filters</span>
            </Button>
          </>
        )}

        <Toggle
          ref={searchToggleRef}
          variant="secondary"
          size="lg"
          className="outline-1 -outline-offset-1 outline-muted-foreground/30 outline-solid max-md:px-0 md:pl-2"
          pressed={isSearch}
          onPressedChange={toggleIsSearch}
        >
          <Search className="size-5" />
          <span className="max-md:sr-only">Search</span>
        </Toggle>
      </div>
    </div>
  )
}
