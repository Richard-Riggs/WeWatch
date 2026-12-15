import { XIcon } from 'lucide-react'
import { useState } from 'react'
import type { Movie } from '@/types/movie'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useSelectedMovieId } from '@/hooks/useSelectedMovieId'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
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
  const title = movie?.title ?? 'Movie details'

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="flex max-h-[calc(100dvh-4rem)] flex-col gap-0 p-0 sm:max-w-3xl">
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <DialogTitle>{title}</DialogTitle>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer showSwipeHandle open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerContent className="[--drawer-content-height:calc(100dvh-96px)]">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <DrawerHeader className="flex-row items-center justify-between">
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
              <XIcon />
              <span className="sr-only">Close</span>
            </DrawerClose>
          </DrawerHeader>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
