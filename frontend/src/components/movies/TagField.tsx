import { Plus } from 'lucide-react'
import { useTags } from '@/hooks/useTags'
import { Button } from '@/components/ui/button'
import RemovableBadge from '@/components/movies/RemovableBadge'
import TagPicker from '@/components/movies/TagPicker'

type Props = {
  value: string[]
  onValueChange: (slugs: string[]) => void
}

export default function TagField({ value, onValueChange }: Props) {
  const { tags } = useTags()
  const selected = value.flatMap((slug) => tags?.find((tag) => tag.slug === slug) ?? [])

  return (
    <div className="flex flex-wrap items-center gap-2">
      {selected.map(({ slug, label }) => (
        <RemovableBadge
          key={slug}
          label={label}
          className="h-8 rounded-lg border-input pl-2.5 text-sm"
          onRemove={() => onValueChange(value.filter((tagSlug) => tagSlug !== slug))}
        />
      ))}
      <TagPicker
        value={value}
        onValueChange={onValueChange}
        trigger={
          <Button variant="outline">
            <Plus data-icon="inline-start" aria-hidden />
            Add tags
          </Button>
        }
      />
    </div>
  )
}
