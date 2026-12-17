import { FilmIcon, XIcon } from 'lucide-react'
import { useState, type ComponentType, type ReactNode } from 'react'
import type { Movie } from '@/types/movie'
import { isNotFound } from '@/lib/apiError'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useMovieDetails } from '@/hooks/useMovieDetails'
import { useSelectedMovieId } from '@/hooks/useSelectedMovieId'
import MovieDetails from '@/components/movies/MovieDetails'
import { Button } from '@/components/ui/button'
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
  const { query } = useMovieDetails(shownId)
  const notFound = isNotFound(query.error)
  // Close straight away, but change the URL only once the close animation ends,
  // so the page's re-render doesn't stall the animation
  const [closingId, setClosingId] = useState<number>()
  if (movieId === undefined && closingId !== undefined) setClosingId(undefined)
  const isOpen = movieId !== undefined && movieId !== closingId
  const close = () => setClosingId(movieId)
  const handleOpenChange = (open: boolean) => !open && close()
  const handleOpenChangeComplete = (open: boolean) =>
    !open && movieId !== undefined && closeDetails()

  if (isDesktop) {
    return (
      <Dialog
        open={isOpen}
        onOpenChange={handleOpenChange}
        onOpenChangeComplete={handleOpenChangeComplete}
      >
        <DialogContent
          showCloseButton={false}
          className={`top-[round(50%,1px)] flex max-h-[calc(100dvh-4rem)] translate-y-[round(-50%,1px)] flex-col gap-0 overflow-hidden p-0 shadow-xl/20 ${notFound ? 'sm:max-w-sm' : 'sm:max-w-3xl'}`}
        >
          {notFound ? (
            <NotFound Title={DialogTitle} onClose={close} />
          ) : (
            <>
              <div className="min-h-0 flex-1 overflow-y-auto">
                {shownId !== undefined && (
                  <MovieDetails movieId={shownId} placeholder={movie} Title={DialogTitle} />
                )}
              </div>
              <DialogClose className="absolute top-3.5 right-3.5 z-10 flex size-9 items-center justify-center rounded-full bg-black/50 text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <XIcon className="size-4.5" />
                <span className="sr-only">Close</span>
              </DialogClose>
            </>
          )}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <DrawerContent
        className={
          notFound
            ? '[--drawer-content-height:auto]'
            : '[--drawer-content-height:calc(100dvh-96px)]'
        }
      >
        {notFound ? (
          <NotFound Title={DrawerTitle} onClose={close} />
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto pb-[env(safe-area-inset-bottom)]">
            {shownId !== undefined && (
              <MovieDetails movieId={shownId} placeholder={movie} Title={DrawerTitle} />
            )}
          </div>
        )}
        <DrawerSwipeHandle className="absolute inset-x-0 top-0 after:bg-white/55" />
        {!notFound && (
          <DrawerClose className="group/close absolute top-3 right-3 z-10 flex size-11 items-center justify-center outline-none">
            <span className="flex size-8 items-center justify-center rounded-full bg-black/50 text-white group-focus-visible/close:ring-3 group-focus-visible/close:ring-ring/50">
              <XIcon className="size-4" />
            </span>
            <span className="sr-only">Close</span>
          </DrawerClose>
        )}
      </DrawerContent>
    </Drawer>
  )
}

type NotFoundProps = {
  Title: ComponentType<{ className?: string; children?: ReactNode }>
  onClose: () => void
}

function NotFound({ Title, onClose }: NotFoundProps) {
  return (
    <div className="flex flex-col items-center px-5 pt-8 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center">
      <FilmIcon className="size-9 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
      <Title className="mt-3.5 text-lg font-semibold">Movie not found</Title>
      <p className="mt-1.5 text-sm text-muted-foreground">
        The link may be wrong, or the movie was removed from TMDB.
      </p>
      <Button variant="outline" className="mt-5 h-11 w-full" onClick={onClose}>
        Close
      </Button>
    </div>
  )
}
