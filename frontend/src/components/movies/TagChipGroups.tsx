import { useTags } from '@/hooks/useTags'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { chipClassName } from '@/components/movies/GenreToggleGroup'
import type { Tag } from '@/types/tag'

type TagGroup = { group: string; tags: Tag[] }

const groupTags = (tags: Tag[]) =>
  tags.reduce<TagGroup[]>((groups, tag) => {
    const existing = groups.find(({ group }) => group === tag.group)
    if (existing) existing.tags.push(tag)
    else groups.push({ group: tag.group, tags: [tag] })
    return groups
  }, [])

type Props = {
  value: string[]
  onValueChange: (slugs: string[]) => void
}

export default function TagChipGroups({ value, onValueChange }: Props) {
  const { tags = [] } = useTags()

  const handleGroupChange = (groupSlugs: string[], next: string[]) => {
    const kept = value.filter((slug) => !groupSlugs.includes(slug) || next.includes(slug))
    const added = next.filter((slug) => !value.includes(slug))
    onValueChange([...kept, ...added])
  }

  return (
    <div className="flex flex-col gap-4">
      {groupTags(tags).map(({ group, tags }) => {
        const groupSlugs = tags.map((tag) => tag.slug)
        return (
          <div key={group}>
            <h3 className="mb-2 text-xs text-muted-foreground">{group}</h3>
            <ToggleGroup
              multiple
              variant="outline"
              aria-label={group}
              value={value.filter((slug) => groupSlugs.includes(slug))}
              onValueChange={(next: string[]) => handleGroupChange(groupSlugs, next)}
              className="flex-wrap"
            >
              {tags.map((tag) => (
                <ToggleGroupItem key={tag.slug} value={tag.slug} className={chipClassName}>
                  {tag.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        )
      })}
    </div>
  )
}
