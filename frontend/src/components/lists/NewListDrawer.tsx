import { Plus } from 'lucide-react'
import { useState } from 'react'
import NewListForm from '@/components/lists/NewListForm'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerVirtualKeyboardProvider,
} from '@/components/ui/drawer'

type Props = {
  movieId: number
}

export default function NewListDrawer({ movieId }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <Drawer showSwipeHandle open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger
        render={<Button variant="ghost" className="h-12 w-full justify-start gap-3 px-2.5" />}
      >
        <Plus className="size-5" aria-hidden />
        New watchlist
      </DrawerTrigger>
      <DrawerVirtualKeyboardProvider>
        <DrawerContent className="[--bleed:100dvh]">
          <DrawerHeader className="group-data-[swipe-axis=y]/drawer-popup:text-left">
            <DrawerTitle className="text-lg font-semibold">New watchlist</DrawerTitle>
          </DrawerHeader>
          <div className="flex min-h-0 flex-col pb-[max(env(safe-area-inset-bottom),var(--drawer-keyboard-inset,0px))] transition-[padding-bottom] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <NewListForm movieId={movieId} onCreated={close} onCancel={close} />
          </div>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
