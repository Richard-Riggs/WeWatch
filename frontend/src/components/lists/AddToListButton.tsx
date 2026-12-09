import { Bookmark } from 'lucide-react'
import { cn } from 'cn'
import type { Movie } from '@/types/movie'

type Props = {
  movie: Movie
  className?: string
}

export default function AddToListButton({ movie, className }: Props) {
  return (
    <button
      type="button"
      className={cn(
        'flex size-11 items-center justify-center rounded-md text-white opacity-80 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50',
        className
      )}
      aria-label={`Add ${movie.title} to a list`}
    >
      <Bookmark className="size-5 icon-shadow" aria-hidden />
    </button>
  )
}
