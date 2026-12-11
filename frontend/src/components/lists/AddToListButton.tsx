import { Bookmark, X } from 'lucide-react'
import { cn } from 'cn'
import { useNavigate } from 'react-router'
import type { Movie } from '@/types/movie'
import ListPicker from '@/components/lists/ListPicker'
import { Button } from '@/components/ui/button'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useIsMovieSaved } from '@/hooks/useIsMovieSaved'
import { useSession } from '@/hooks/useSession'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerVirtualKeyboardProvider,
} from '@/components/ui/drawer'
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
  const isDesktop = useBreakpoint('md')

  const handleOpenChange = (open: boolean, eventDetails: { cancel: () => void }) => {
    if (open && !isAuthenticated) {
      eventDetails.cancel()
      navigate(loginPath)
    }
  }

  const trigger = (
    <button
      type="button"
      className={cn(
        'flex size-11 items-center justify-center rounded-md text-white opacity-80 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50',
        className
      )}
    />
  )
  const triggerLabel = isSaved
    ? `${movie.title} is on your lists. Edit lists`
    : `Add ${movie.title} to a list`
  const icon = (
    <Bookmark className="size-5 icon-shadow" fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
  )

  if (isDesktop) {
    return (
      <Popover onOpenChange={handleOpenChange}>
        <PopoverTrigger render={trigger} aria-label={triggerLabel}>
          {icon}
        </PopoverTrigger>
        <PopoverContent align="end" className="max-h-(--available-height) w-80 gap-0 p-0">
          <PopoverHeader className="border-b px-4 py-3">
            <PopoverTitle className="text-base font-semibold">Add to list</PopoverTitle>
            <PopoverDescription>{heading}</PopoverDescription>
          </PopoverHeader>
          <ListPicker movieId={movie.id} />
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <Drawer showSwipeHandle onOpenChange={handleOpenChange}>
      <DrawerTrigger render={trigger} aria-label={triggerLabel}>
        {icon}
      </DrawerTrigger>
      <DrawerVirtualKeyboardProvider>
        <DrawerContent className="[--bleed:100dvh]">
          <DrawerHeader className="relative border-b pr-14 pb-4 group-data-[swipe-axis=y]/drawer-popup:text-left">
            <DrawerTitle className="font-semibold">Add to list</DrawerTitle>
            <DrawerDescription>{heading}</DrawerDescription>
            <DrawerClose
              render={<Button variant="ghost" size="icon-sm" className="absolute top-3 right-3" />}
            >
              <X aria-hidden />
              <span className="sr-only">Close</span>
            </DrawerClose>
          </DrawerHeader>
          <div className="flex min-h-0 flex-col pb-[max(env(safe-area-inset-bottom),var(--drawer-keyboard-inset,0px))] transition-[padding-bottom] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <ListPicker movieId={movie.id} />
          </div>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
