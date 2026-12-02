import { useGenres } from '@/hooks/useGenres'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { SlidersHorizontal } from 'lucide-react'

export default function MovieFiltersBar() {
  const { genres } = useGenres()
  const { filters, setFilters } = useMovieFilters()

  const selectedGenres = filters.genreIds?.map(String) ?? []
  const handleGenresChange = (value: string[]) => {
    setFilters({ ...filters, genreIds: value.map(Number) })
  }

  return (
    <div className="sticky top-14 z-30 -mx-4 -mt-6 bg-background/80 p-2 px-4 backdrop-blur-lg md:top-16 md:-mx-6 md:-mt-8 md:px-6">
      <div className="flex items-center gap-2">
        <Button variant="outline" className="shrink-0">
          <SlidersHorizontal data-icon="inline-start" /> Filters
        </Button>
        <div className="-m-1 min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto p-1">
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
      </div>
    </div>
  )
}
