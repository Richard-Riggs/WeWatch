import { useTags } from '@/hooks/useTags'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { chipClassName } from '@/components/movies/GenreToggleGroup'
import type { Tag } from '@/types/tag'

export const MAX_TAGS = 3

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
  query?: string
}

export default function TagChipGroups({ value, onValueChange, query = '' }: Props) {
  const { tags = [] } = useTags()
  const term = query.trim().toLowerCase()
  const visible = tags.filter((tag) => tag.label.toLowerCase().includes(term))
  const atMax = value.length >= MAX_TAGS

  const handleGroupChange = (groupSlugs: string[], next: string[]) => {
    const kept = value.filter((slug) => !groupSlugs.includes(slug) || next.includes(slug))
    const added = next.filter((slug) => !value.includes(slug))
    onValueChange([...kept, ...added])
  }

  if (tags.length > 0 && visible.length === 0) {
    return <p className="text-sm text-muted-foreground">No tags match</p>
  }

  return (
    <div className="flex flex-col gap-4">
      {groupTags(visible).map(({ group, tags }) => {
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
                <ToggleGroupItem
                  key={tag.slug}
                  value={tag.slug}
                  disabled={atMax && !value.includes(tag.slug)}
                  className={chipClassName}
                >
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
