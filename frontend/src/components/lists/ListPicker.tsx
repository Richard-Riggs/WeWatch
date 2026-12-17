import { Plus } from 'lucide-react'
import { useState } from 'react'
import ListPickerRow from '@/components/lists/ListPickerRow'
import NewListDrawer from '@/components/lists/NewListDrawer'
import NewListForm from '@/components/lists/NewListForm'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useMovieLists } from '@/hooks/useMovieLists'
import type { MovieList } from '@/types/movieList'

type Props = {
  movieId: number
}

export default function ListPicker({ movieId }: Props) {
  const { movieLists, query } = useMovieLists()
  const [isCreating, setIsCreating] = useState(false)
  const isDesktop = useBreakpoint('md')

  if (!movieLists) {
    return query.isError ? (
      <div className="flex flex-col items-start gap-2 px-4 py-3">
        <p className="text-muted-foreground">Couldn't load your watchlists</p>
        <Button variant="outline" size="sm" onClick={() => query.refetch()}>
          Retry
        </Button>
      </div>
    ) : (
      <ListPickerSkeleton />
    )
  }

  if (movieLists.length === 0) {
    return <NewListForm movieId={movieId} label="Start your first watchlist" />
  }

  return (
    <>
      <ListPickerRows lists={movieLists} movieId={movieId} />
      {!isDesktop ? (
        <div className="border-t p-1.5">
          <NewListDrawer movieId={movieId} />
        </div>
      ) : isCreating ? (
        <NewListForm
          movieId={movieId}
          className="border-t"
          onCreated={() => setIsCreating(false)}
          onCancel={() => setIsCreating(false)}
        />
      ) : (
        <div className="border-t p-1.5">
          <Button
            variant="ghost"
            className="h-10 w-full justify-start gap-3 px-2.5"
            onClick={() => setIsCreating(true)}
          >
            <Plus className="size-5" aria-hidden />
            New watchlist
          </Button>
        </div>
      )}
    </>
  )
}

function ListPickerRows({ lists, movieId }: { lists: MovieList[]; movieId: number }) {
  const [initialOrder] = useState(() => lists.map((list) => list.id))
  const position = (id: number) => initialOrder.indexOf(id)
  const sortedLists = lists.toSorted((a, b) => position(a.id) - position(b.id))

  return (
    <div className="flex min-h-0 flex-col overflow-y-auto p-1.5">
      {sortedLists.map((list) => (
        <ListPickerRow key={list.id} list={list} movieId={movieId} />
      ))}
    </div>
  )
}

function ListPickerSkeleton() {
  return (
    <div className="flex flex-col p-1.5" aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex h-12 items-center gap-3 px-2.5 md:h-10">
          <Skeleton className="size-5 rounded-[5px]" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  )
}
