import type { ReactNode } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerVirtualKeyboardProvider,
} from '@/components/ui/drawer'
import { useBreakpoint } from '@/hooks/useBreakpoint'

type Props = {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

export default function ListNameDialog({ title, open, onOpenChange, children }: Props) {
  const isDesktop = useBreakpoint('md')

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent showCloseButton={false} className="gap-0 p-0">
          <DialogHeader className="px-4 pt-4">
            <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer showSwipeHandle open={open} onOpenChange={onOpenChange}>
      <DrawerVirtualKeyboardProvider>
        <DrawerContent className="[--bleed:100dvh]">
          <DrawerHeader className="group-data-[swipe-axis=y]/drawer-popup:text-left">
            <DrawerTitle className="text-lg font-semibold">{title}</DrawerTitle>
          </DrawerHeader>
          <div className="flex min-h-0 flex-col pb-[max(env(safe-area-inset-bottom),var(--drawer-keyboard-inset,0px))] transition-[padding-bottom] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]">
            {children}
          </div>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
