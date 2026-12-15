import { XIcon } from 'lucide-react'
import { useState } from 'react'
import type { Movie } from '@/types/movie'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useSelectedMovieId } from '@/hooks/useSelectedMovieId'
import MovieDetails from '@/components/movies/MovieDetails'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerSwipeHandle,
  DrawerTitle,
} from '@/components/ui/drawer'

type Props = {
  movies?: Movie[]
}

export default function MovieDetailsModal({ movies }: Props) {
  const { movieId, closeDetails } = useSelectedMovieId()
  const isDesktop = useBreakpoint('md')
  const [shownId, setShownId] = useState(movieId)
  if (movieId !== undefined && movieId !== shownId) setShownId(movieId)
  const movie = movies?.find((m) => m.id === shownId)
  const isOpen = movieId !== undefined
  const handleOpenChange = (open: boolean) => !open && closeDetails()

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="top-[round(50%,1px)] flex max-h-[calc(100dvh-4rem)] translate-y-[round(-50%,1px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
        >
          <div className="min-h-0 flex-1 overflow-y-auto">
            {movie ? (
              <MovieDetails movie={movie} Title={DialogTitle} />
            ) : (
              <DialogTitle className="p-8">Movie details</DialogTitle>
            )}
          </div>
          <DialogClose className="absolute top-3.5 right-3.5 z-10 flex size-9 items-center justify-center rounded-full bg-black/50 text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <XIcon className="size-4.5" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerContent className="[--drawer-content-height:calc(100dvh-96px)]">
        <div className="min-h-0 flex-1 overflow-y-auto pb-[env(safe-area-inset-bottom)]">
          {movie ? (
            <MovieDetails movie={movie} Title={DrawerTitle} />
          ) : (
            <DrawerTitle className="p-4 pt-14">Movie details</DrawerTitle>
          )}
        </div>
        <DrawerSwipeHandle className="absolute inset-x-0 top-0 after:bg-white/55" />
        <DrawerClose className="group/close absolute top-3 right-3 z-10 flex size-11 items-center justify-center outline-none">
          <span className="flex size-8 items-center justify-center rounded-full bg-black/50 text-white group-focus-visible/close:ring-3 group-focus-visible/close:ring-ring/50">
            <XIcon className="size-4" />
          </span>
          <span className="sr-only">Close</span>
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  )
}
