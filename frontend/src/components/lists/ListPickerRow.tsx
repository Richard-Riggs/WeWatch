import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useSetMovieOnList } from '@/hooks/useSetMovieOnList'
import type { MovieList } from '@/types/movieList'

type Props = {
  list: MovieList
  movieId: number
}

export default function ListPickerRow({ list, movieId }: Props) {
  const checked = list.movieIds.includes(movieId)
  const { mutate } = useSetMovieOnList(list.id)

  return (
    <Label className="h-10 gap-3 rounded-md px-2.5 font-normal hover:bg-accent">
      <Checkbox
        className="size-5 rounded-[5px]"
        checked={checked}
        onCheckedChange={(isOnList) => mutate({ movieId, isOnList })}
      />
      <span className="min-w-0 flex-1 truncate leading-5">{list.name}</span>
      <span className="text-xs text-muted-foreground tabular-nums">{list.movieCount}/20</span>
    </Label>
  )
}
