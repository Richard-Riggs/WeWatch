import { Link } from 'react-router'
import ListActionsMenu from '@/components/lists/ListActionsMenu'
import ListPosterCarousel from '@/components/lists/ListPosterCarousel'
import ListPosterStrip from '@/components/lists/ListPosterStrip'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatEdited } from '@/lib/relativeTime'
import { MAX_MOVIES_PER_LIST, type MovieList } from '@/types/movieList'

export default function ListCard({ list }: { list: MovieList }) {
  return (
    <div className="relative">
      <Link
        to={`/lists/${list.id}`}
        className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Card size="sm">
          <CardHeader>
            <CardTitle className="pr-8">{list.name}</CardTitle>
            <CardDescription>
              {list.movieCount} of {MAX_MOVIES_PER_LIST} · {formatEdited(list.updatedAt)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ListPosterCarousel posterPaths={list.posterPaths} />
            <ListPosterStrip posterPaths={list.posterPaths} movieCount={list.movieCount} />
          </CardContent>
        </Card>
      </Link>
      <ListActionsMenu list={list} className="absolute top-1.5 right-1.5" />
    </div>
  )
}

export function ListCardSkeleton() {
  return (
    <Card size="sm">
      <CardHeader>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-40" />
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 md:hidden">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="aspect-2/3 w-21" />
          ))}
        </div>
        <div className="hidden grid-cols-4 gap-1.5 md:grid">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="aspect-2/3" />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
