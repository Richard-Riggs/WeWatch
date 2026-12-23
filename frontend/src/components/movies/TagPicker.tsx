import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import TagChipGroups, { MAX_TAGS } from '@/components/movies/TagChipGroups'

type Props = {
  value: string[]
  onValueChange: (slugs: string[]) => void
  trigger: React.ReactElement
}

export default function TagPicker({ value, onValueChange, trigger }: Props) {
  const isDesktop = useBreakpoint('md')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setQuery('')
    setOpen(nextOpen)
  }

  const count = value.length
  const hint =
    count > 0 ? `${count} selected${count >= MAX_TAGS ? ' (max)' : ''}` : `Choose up to ${MAX_TAGS}`
  const search = (
    <InputGroup className="mt-1 mb-4">
      <InputGroupAddon>
        <Search aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        placeholder="Search tags"
        aria-label="Search tags"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="[&::-webkit-search-cancel-button]:appearance-none"
      />
      {query && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-sm"
            aria-label="Clear search"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setQuery('')}
          >
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
  const body = <TagChipGroups value={value} onValueChange={onValueChange} query={query} />
  const actions = (
    <>
      <Button variant="outline" size="lg" className="flex-1" onClick={() => onValueChange([])}>
        Reset
      </Button>
      <Button size="lg" className="flex-1" onClick={() => setOpen(false)}>
        Done
      </Button>
    </>
  )

  if (isDesktop) {
    return (
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetTrigger render={trigger} />
        <SheetContent className="duration-300 data-ending-style:opacity-100 data-starting-style:opacity-100 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full">
          <SheetHeader className="gap-2 border-b">
            <SheetTitle className="text-xl font-semibold">Tags</SheetTitle>
            <SheetDescription>{hint}</SheetDescription>
          </SheetHeader>
          <div className="overflow-y-auto px-4">
            {search}
            {body}
          </div>
          <SheetFooter className="flex-row border-t pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
            {actions}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Drawer showSwipeHandle open={open} onOpenChange={handleOpenChange}>
      <DrawerTrigger render={trigger} />
      <DrawerContent className="[--bleed:100dvh] [--drawer-content-height:var(--drawer-content-max-height)]">
        <DrawerHeader className="border-b pb-4 group-data-[swipe-axis=y]/drawer-popup:text-left">
          <DrawerTitle className="text-lg font-semibold">Tags</DrawerTitle>
          <DrawerDescription>{hint}</DrawerDescription>
        </DrawerHeader>
        <div className="min-h-0 overflow-y-auto p-4">
          {search}
          {body}
        </div>
        <DrawerFooter className="flex-row border-t pt-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
          {actions}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
