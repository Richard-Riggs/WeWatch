import { useWatchProviders } from '@/hooks/useWatchProviders'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { chipClassName } from '@/components/movies/GenreToggleGroup'
import ServiceLogo from '@/components/movies/ServiceLogo'

type Props = {
  value: number[]
  onValueChange: (providerIds: number[]) => void
  className?: string
}

export default function ServiceToggleGroup({ value, onValueChange, className }: Props) {
  const { watchProviders } = useWatchProviders()

  return (
    <ToggleGroup
      variant="outline"
      aria-label="Streaming services"
      value={value.map(String)}
      onValueChange={(ids) => onValueChange(ids.map(Number))}
      className={className}
      multiple={true}
    >
      {watchProviders?.map(({ id, name, logoPath }) => (
        <ToggleGroupItem key={id} value={String(id)} className={chipClassName}>
          <ServiceLogo logoPath={logoPath} className="size-5" />
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
