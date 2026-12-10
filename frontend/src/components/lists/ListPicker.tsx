import { useState } from 'react'
import ListPickerRow from '@/components/lists/ListPickerRow'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useMovieLists } from '@/hooks/useMovieLists'
import type { MovieList } from '@/types/movieList'

type Props = {
  movieId: number
}

export default function ListPicker({ movieId }: Props) {
  const { movieLists, query } = useMovieLists()

  if (!movieLists) {
    return query.isError ? (
      <div className="flex flex-col items-start gap-2 px-4 py-3">
        <p className="text-muted-foreground">Couldn't load your lists</p>
        <Button variant="outline" size="sm" onClick={() => query.refetch()}>
          Retry
        </Button>
      </div>
    ) : (
      <ListPickerSkeleton />
    )
  }

  if (movieLists.length === 0) {
    return <p className="px-4 py-3 text-muted-foreground">No lists yet</p>
  }

  return <ListPickerRows lists={movieLists} movieId={movieId} />
}

function ListPickerRows({ lists, movieId }: { lists: MovieList[]; movieId: number }) {
  const [initialOrder] = useState(() => lists.map((list) => list.id))
  const position = (id: number) => initialOrder.indexOf(id)
  const sortedLists = lists.toSorted((a, b) => position(a.id) - position(b.id))

  return (
    <div className="flex flex-col p-1.5">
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
        <div key={i} className="flex h-10 items-center gap-3 px-2.5">
          <Skeleton className="size-5 rounded-[5px]" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  )
}
