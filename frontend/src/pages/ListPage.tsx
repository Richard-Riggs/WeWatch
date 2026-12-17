import { useAutoAnimate } from '@formkit/auto-animate/react'
import { ChevronLeft, Plus } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import LoadError from '@/components/layout/LoadError'
import PageHeading from '@/components/layout/PageHeading'
import ListActionsMenu from '@/components/lists/ListActionsMenu'
import ListPageEmpty from '@/components/lists/ListPageEmpty'
import RemoveFromListButton from '@/components/lists/RemoveFromListButton'
import MovieCard, { MovieCardSkeleton } from '@/components/movies/MovieCard'
import MovieDetailsModal from '@/components/movies/MovieDetailsModal'
import MovieGrid from '@/components/movies/MovieGrid'
import { buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from '@/components/ui/toast'
import { useAnimatedHeight } from '@/hooks/useAnimatedHeight'
import { useMovieList } from '@/hooks/useMovieList'
import { isNotFound } from '@/lib/apiError'
import { gridAnimation } from '@/lib/gridAnimation'
import NotFoundPage from '@/pages/NotFoundPage'
import { cn } from 'cn'
import { MAX_MOVIES_PER_LIST } from '@/types/movieList'

export default function ListPage() {
  const navigate = useNavigate()
  const [gridRef] = useAutoAnimate<HTMLDivElement>(gridAnimation)
  const heightRef = useAnimatedHeight()
  const { movieList, query } = useMovieList(Number(useParams().id))

  if (isNotFound(query.error)) return <NotFoundPage />

  return (
    <div className="flex flex-col gap-2">
      <Link
        to="/lists"
        className="-ml-1.5 inline-flex h-11 items-center gap-1 self-start text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4.5" aria-hidden />
        Your watchlists
      </Link>
      {movieList ? (
        <>
          <div className="flex items-start justify-between gap-2">
            <PageHeading
              title={movieList.name}
              description={`${movieList.movieCount} of ${MAX_MOVIES_PER_LIST} movies`}
              className="min-w-0 text-left"
            />
            <ListActionsMenu
              list={movieList}
              onDeleted={() => {
                navigate('/lists', { replace: true })
                toast.add({ type: 'success', title: `Deleted ${movieList.name}` })
              }}
            />
          </div>
          {movieList.movieCount >= MAX_MOVIES_PER_LIST && (
            <p className="text-sm text-muted-foreground">This watchlist is full</p>
          )}
          {query.isPlaceholderData && movieList.movieCount > 0 ? (
            <MovieGridSkeleton count={movieList.movieCount} />
          ) : movieList.items.length === 0 ? (
            <ListPageEmpty />
          ) : (
            <>
              <div ref={heightRef} className="mt-4">
                <MovieGrid ref={gridRef}>
                  {movieList.items.map((item) => (
                    <MovieCard
                      key={item.id}
                      movie={item.movie}
                      action={<RemoveFromListButton list={movieList} movie={item.movie} />}
                    />
                  ))}
                </MovieGrid>
              </div>
              <Link
                to="/discover"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'mt-6 w-full sm:w-auto sm:self-start'
                )}
              >
                <Plus data-icon="inline-start" />
                Add movies
              </Link>
            </>
          )}
        </>
      ) : query.isError ? (
        <LoadError
          message="Couldn't load this watchlist"
          onRetry={() => query.refetch()}
          retrying={query.isFetching}
        />
      ) : (
        <ListPageSkeleton />
      )}
      <MovieDetailsModal movies={movieList?.items.map((item) => item.movie)} />
    </div>
  )
}

function ListPageSkeleton() {
  return (
    <>
      <Skeleton className="h-8 w-48 xl:h-12" />
      <Skeleton className="h-4 w-28" />
      <MovieGridSkeleton count={6} />
    </>
  )
}

function MovieGridSkeleton({ count }: { count: number }) {
  return (
    <MovieGrid className="mt-4">
      {Array.from({ length: count }, (_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </MovieGrid>
  )
}
