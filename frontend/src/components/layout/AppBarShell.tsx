type Props = {
  children?: React.ReactNode
}

export default function AppBarShell({ children }: Props) {
  return (
    <header className="sticky top-0 z-40 flex w-full justify-center border-b bg-background shadow-lg/40 [view-transition-name:app-bar] in-has-data-toolbar:shadow-none">
      <div className="flex h-14 w-full max-w-7xl items-center gap-4 px-4 md:h-16 md:px-6">
        {children}
      </div>
    </header>
  )
}
