import ListPickerRow from '@/components/lists/ListPickerRow'
import { useMovieLists } from '@/hooks/useMovieLists'

type Props = {
  movieId: number
}

export default function ListPicker({ movieId }: Props) {
  const { movieLists } = useMovieLists()

  if (movieLists?.length === 0) {
    return <p className="px-4 py-3 text-muted-foreground">No lists yet</p>
  }

  return (
    <div className="flex flex-col p-1.5">
      {movieLists?.map((list) => (
        <ListPickerRow key={list.id} list={list} movieId={movieId} />
      ))}
    </div>
  )
}
