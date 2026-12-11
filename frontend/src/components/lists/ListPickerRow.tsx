import { cn } from 'cn'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useSetMovieOnList } from '@/hooks/useSetMovieOnList'
import { MAX_MOVIES_PER_LIST, type MovieList } from '@/types/movieList'

type Props = {
  list: MovieList
  movieId: number
}

export default function ListPickerRow({ list, movieId }: Props) {
  const checked = list.movieIds.includes(movieId)
  const isFull = list.movieCount >= MAX_MOVIES_PER_LIST && !checked
  const { mutate } = useSetMovieOnList(list)

  return (
    <Label
      className={cn(
        'h-12 shrink-0 gap-3 rounded-md px-2.5 font-normal md:h-10',
        isFull ? 'text-muted-foreground' : 'hover:bg-accent'
      )}
    >
      <Checkbox
        className="size-5 rounded-[5px]"
        checked={checked}
        disabled={isFull}
        onCheckedChange={(isOnList) => mutate({ movieId, isOnList })}
      />
      <span className="min-w-0 flex-1 truncate leading-5">{list.name}</span>
      <span className="text-xs text-muted-foreground tabular-nums">
        {isFull ? 'Full' : `${list.movieCount}/${MAX_MOVIES_PER_LIST}`}
      </span>
    </Label>
  )
}
