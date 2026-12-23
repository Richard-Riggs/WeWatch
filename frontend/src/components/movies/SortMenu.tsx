import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useMovieFilters } from '@/hooks/useMovieFilters'
import { movieSortLabels, movieSorts, type MovieSort } from '@/lib/movieSorts'

type Props = {
  trigger: React.ReactElement
}

export default function SortMenu({ trigger }: Props) {
  const { filters, setFilters } = useMovieFilters()

  const handleSortChange = (sort: MovieSort) => {
    setFilters({ ...filters, sort: sort === 'popularity' ? undefined : sort })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" className="w-48 md:w-40">
        <DropdownMenuRadioGroup
          value={filters.sort ?? 'popularity'}
          onValueChange={handleSortChange}
        >
          {movieSorts.map((sort) => (
            <DropdownMenuRadioItem
              key={sort}
              value={sort}
              closeOnClick
              className="max-md:py-2.5 max-md:pl-3 max-md:text-base"
            >
              {movieSortLabels[sort]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
