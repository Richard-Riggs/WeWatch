import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import LoadError from '@/components/layout/LoadError'
import PageHeading from '@/components/layout/PageHeading'
import ListCard, { ListCardSkeleton } from '@/components/lists/ListCard'
import ListNameDialog from '@/components/lists/ListNameDialog'
import NewListForm from '@/components/lists/NewListForm'
import YourListsEmpty from '@/components/lists/YourListsEmpty'
import { Button } from '@/components/ui/button'
import { useMovieLists } from '@/hooks/useMovieLists'

const gridClassName = 'grid grid-cols-1 gap-3 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))]'

export default function YourLists() {
  const { movieLists, query } = useMovieLists()
  const [isCreating, setIsCreating] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="mx-auto flex max-w-240 flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <PageHeading title="Your watchlists" className="text-left" />
        {movieLists?.length !== 0 && (
          <Button onClick={() => setIsCreating(true)}>
            <Plus data-icon="inline-start" />
            New watchlist
          </Button>
        )}
      </div>
      {movieLists?.length === 0 ? (
        <YourListsEmpty onCreate={() => setIsCreating(true)} />
      ) : movieLists ? (
        <ul className={gridClassName}>
          {movieLists.map((list) => (
            <li key={list.id}>
              <ListCard list={list} />
            </li>
          ))}
        </ul>
      ) : query.isError ? (
        <LoadError
          message="Couldn't load your watchlists"
          onRetry={() => query.refetch()}
          retrying={query.isFetching}
        />
      ) : (
        <ul className={gridClassName}>
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i}>
              <ListCardSkeleton />
            </li>
          ))}
        </ul>
      )}
      <ListNameDialog title="New watchlist" open={isCreating} onOpenChange={setIsCreating}>
        <NewListForm
          onCreated={(list) => navigate(`/lists/${list.id}`)}
          onCancel={() => setIsCreating(false)}
        />
      </ListNameDialog>
    </div>
  )
}
