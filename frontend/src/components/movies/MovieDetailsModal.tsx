import { XIcon } from 'lucide-react'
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
  const movie = movies?.find((m) => m.id === movieId)
  const isOpen = movieId !== undefined
  const handleOpenChange = (open: boolean) => !open && closeDetails()
  const title = movie?.title ?? 'Movie details'

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogTitle>{title}</DialogTitle>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer showSwipeHandle open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between">
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
            <XIcon />
            <span className="sr-only">Close</span>
          </DrawerClose>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  )
}
