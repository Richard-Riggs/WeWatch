import { ListVideo, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function YourListsEmpty({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <ListVideo className="size-10 text-muted-foreground" strokeWidth={1.5} aria-hidden />
      <h2 className="mt-2 text-lg font-semibold">Start your first watchlist</h2>
      <p className="text-sm text-muted-foreground">
        Add up to 20 movies, then invite people to vote.
      </p>
      <Button size="lg" className="mt-3" onClick={onCreate}>
        <Plus data-icon="inline-start" />
        Create watchlist
      </Button>
    </div>
  )
}
