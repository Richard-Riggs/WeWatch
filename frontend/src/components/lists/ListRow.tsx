import { Link } from 'react-router'
import ListActionsMenu from '@/components/lists/ListActionsMenu'
import ListPosterStrip, { ListPosterStripSkeleton } from '@/components/lists/ListPosterStrip'
import { Skeleton } from '@/components/ui/skeleton'
import { formatEdited } from '@/lib/relativeTime'
import { MAX_MOVIES_PER_LIST, type MovieList } from '@/types/movieList'

export default function ListRow({ list }: { list: MovieList }) {
  return (
    <div className="flex flex-col gap-3 py-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={`/lists/${list.id}`}
            className="block truncate rounded-sm text-lg font-semibold outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {list.name}
          </Link>
          <p className="text-sm text-muted-foreground">
            {list.movieCount} of {MAX_MOVIES_PER_LIST} · {formatEdited(list.updatedAt)}
          </p>
        </div>
        <ListActionsMenu list={list} />
      </div>
      {/* Mouse and touch only: the name is the link for keyboards and screen readers */}
      <Link to={`/lists/${list.id}`} tabIndex={-1} aria-hidden="true">
        <ListPosterStrip posterPaths={list.posterPaths} movieCount={list.movieCount} />
      </Link>
    </div>
  )
}

export function ListRowSkeleton() {
  return (
    <div className="flex flex-col gap-3 py-4" aria-hidden="true">
      <div>
        <div className="text-lg">
          <Skeleton className="inline-block h-4.5 w-40 align-middle" />
          {'​'}
        </div>
        <div className="text-sm">
          <Skeleton className="inline-block h-3.5 w-28 align-middle" />
          {'​'}
        </div>
      </div>
      <ListPosterStripSkeleton />
    </div>
  )
}
