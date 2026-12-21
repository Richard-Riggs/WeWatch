import { Plus, Tag } from 'lucide-react'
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
          icon={<Tag data-icon="inline-start" className="ml-1" aria-hidden />}
          className="h-8 rounded-lg text-sm"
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
