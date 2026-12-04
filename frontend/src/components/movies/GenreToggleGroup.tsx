import { useGenres } from '@/hooks/useGenres'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const chipClassName =
  'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/80'

type Props = {
  value: number[]
  onValueChange: (genreIds: number[]) => void
  className?: string
}

export default function GenreToggleGroup({ value, onValueChange, className }: Props) {
  const { genres } = useGenres()

  // "All" is always selected when no other genre is selected.
  const selected = value.length > 0 ? value.map(String) : ['all']
  const handleValueChange = (ids: string[]) => {
    const genreIds = ids.filter((id) => id !== 'all').map(Number)
    if (genreIds.length === 0 && value.length === 0) return
    onValueChange(genreIds)
  }

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      aria-label="Genres"
      value={selected}
      onValueChange={handleValueChange}
      className={className}
    >
      <ToggleGroupItem value={'all'} className={chipClassName}>
        All
      </ToggleGroupItem>
      {genres?.map((genre) => (
        <ToggleGroupItem key={genre.id} value={String(genre.id)} className={chipClassName}>
          {genre.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
