import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import type { DiscoverPreset } from '@/lib/discoverPresets'
import { filtersToSearchParams } from '@/lib/movieFilterParams'

export default function PresetRow({ preset }: { preset: DiscoverPreset }) {
  const to = `/discover?${filtersToSearchParams(preset.filters)}`

  return (
    <section>
      <h2 className="text-lg font-semibold">
        <Link to={to} className="inline-flex items-center gap-1">
          {preset.title}
          <ChevronRight className="size-5" />
        </Link>
      </h2>
    </section>
  )
}
