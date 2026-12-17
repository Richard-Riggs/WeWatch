import { useQueryClient } from '@tanstack/react-query'
import { Bookmark } from 'lucide-react'
import { cn } from 'cn'
import { maxBy } from 'es-toolkit'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { Movie } from '@/types/movie'
import { MAX_MOVIES_PER_LIST, type MovieList } from '@/types/movieList'
import ListPicker from '@/components/lists/ListPicker'
import { Button } from '@/components/ui/button'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useMovieListCount } from '@/hooks/useMovieListCount'
import { useSession } from '@/hooks/useSession'
import { addMovieToList } from '@/hooks/useSetMovieOnList'
import { movieListsQuery } from '@/queries/movieListsQuery'
import {
  Drawer,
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
import { toast } from '@/components/ui/toast'

type Props = {
  movie: Pick<Movie, 'id' | 'title' | 'releaseDate'>
  variant?: 'icon' | 'button'
  className?: string
}

export default function AddToListButton({ movie, variant = 'icon', className }: Props) {
  const year = movie.releaseDate.split('-')[0]
  const heading = year ? `${movie.title} (${year})` : movie.title
  const listCount = useMovieListCount(movie.id)
  const isSaved = listCount > 0
  const { isAuthenticated } = useSession()
  const { loginPath } = useAuthLinks()
  const navigate = useNavigate()
  const isDesktop = useBreakpoint('md')
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)

  const quickAdd = async (list: MovieList) => {
    if (await addMovieToList(queryClient, list, movie.id)) {
      toast.add({
        id: 'quick-add',
        type: 'success',
        title: `Added to ${list.name}`,
        actionProps: {
          children: 'Change',
          onClick: () => {
            toast.close('quick-add')
            setIsOpen(true)
          },
        },
      })
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (open && !isAuthenticated) {
      navigate(loginPath)
      return
    }

    const list =
      open && !isSaved && findQuickAddList(queryClient.getQueryData(movieListsQuery.queryKey))
    if (list) {
      quickAdd(list)
      return
    }

    setIsOpen(open)
  }

  const isButton = variant === 'button'
  const trigger = isButton ? (
    <Button className={cn('h-11 w-full', className)} />
  ) : (
    <button
      type="button"
      className={cn(
        'flex size-11 items-center justify-center rounded-md text-white opacity-80 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50',
        className
      )}
    />
  )
  const triggerLabel = isButton
    ? undefined
    : isSaved
      ? `${movie.title} is on your watchlists. Edit watchlists`
      : `Add ${movie.title} to a watchlist`
  const triggerContent = isButton ? (
    <>
      <Bookmark fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
      {isSaved ? `On ${listCount} watchlist${listCount === 1 ? '' : 's'}` : 'Add to watchlist'}
    </>
  ) : (
    <Bookmark className="size-5 icon-shadow" fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
  )

  if (isDesktop) {
    return (
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger render={trigger} aria-label={triggerLabel}>
          {triggerContent}
        </PopoverTrigger>
        <PopoverContent
          align={isButton ? 'start' : 'end'}
          className="max-h-(--available-height) w-80 gap-0 p-0"
        >
          <PopoverHeader className="border-b px-4 py-3">
            <PopoverTitle className="text-base font-semibold">Add to watchlist</PopoverTitle>
            <PopoverDescription>{heading}</PopoverDescription>
          </PopoverHeader>
          <ListPicker movieId={movie.id} />
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <Drawer showSwipeHandle open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerTrigger render={trigger} aria-label={triggerLabel}>
        {triggerContent}
      </DrawerTrigger>
      <DrawerVirtualKeyboardProvider>
        <DrawerContent className="[--bleed:100dvh] [--drawer-content-height:auto]">
          <DrawerHeader className="border-b pb-4 group-data-[swipe-axis=y]/drawer-popup:text-left">
            <DrawerTitle className="text-lg font-semibold">Add to watchlist</DrawerTitle>
            <DrawerDescription>{heading}</DrawerDescription>
          </DrawerHeader>
          <div className="flex min-h-0 flex-col pb-[max(env(safe-area-inset-bottom),var(--drawer-keyboard-inset,0px))] transition-[padding-bottom] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <ListPicker movieId={movie.id} />
          </div>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}

// The list last added to, unless it's full
function findQuickAddList(lists: MovieList[] = []) {
  const list = maxBy(lists, (l) => (l.lastAddedAt ? Date.parse(l.lastAddedAt) : 0))
  return list && list.movieCount < MAX_MOVIES_PER_LIST ? list : undefined
}
