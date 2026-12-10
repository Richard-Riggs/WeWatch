import { Bookmark } from 'lucide-react'
import { cn } from 'cn'
import { useNavigate } from 'react-router'
import type { Movie } from '@/types/movie'
import ListPicker from '@/components/lists/ListPicker'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useIsMovieSaved } from '@/hooks/useIsMovieSaved'
import { useSession } from '@/hooks/useSession'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

type Props = {
  movie: Movie
  className?: string
}

export default function AddToListButton({ movie, className }: Props) {
  const year = movie.releaseDate.split('-')[0]
  const heading = year ? `${movie.title} (${year})` : movie.title
  const isSaved = useIsMovieSaved(movie.id)
  const { isAuthenticated } = useSession()
  const { loginPath } = useAuthLinks()
  const navigate = useNavigate()

  return (
    <Popover
      onOpenChange={(open, eventDetails) => {
        if (open && !isAuthenticated) {
          eventDetails.cancel()
          navigate(loginPath)
        }
      }}
    >
      <PopoverTrigger
        render={
          <button
            type="button"
            className={cn(
              'flex size-11 items-center justify-center rounded-md text-white opacity-80 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50',
              className
            )}
          />
        }
        aria-label={
          isSaved ? `${movie.title} is on your lists. Edit lists` : `Add ${movie.title} to a list`
        }
      >
        <Bookmark
          className="size-5 icon-shadow"
          fill={isSaved ? 'currentColor' : 'none'}
          aria-hidden
        />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 gap-0 p-0">
        <PopoverHeader className="border-b px-4 py-3">
          <PopoverTitle className="text-base font-semibold">Add to list</PopoverTitle>
          <PopoverDescription>{heading}</PopoverDescription>
        </PopoverHeader>
        <ListPicker movieId={movie.id} />
      </PopoverContent>
    </Popover>
  )
}
