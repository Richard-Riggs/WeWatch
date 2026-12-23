import { useGenres } from '@/hooks/useGenres'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export const chipClassName =
  'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/80'

type Props = {
  value: number[]
  onValueChange: (genreIds: number[]) => void
  className?: string
}

export default function GenreToggleGroup({ value, onValueChange, className }: Props) {
  const { genres } = useGenres()

  return (
    <ToggleGroup
      variant="outline"
      aria-label="Genres"
      value={value.map(String)}
      onValueChange={(ids) => onValueChange(ids.map(Number))}
      className={className}
    >
      {genres?.map(({ id, name }) => (
        <ToggleGroupItem key={id} value={String(id)} className={chipClassName}>
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
