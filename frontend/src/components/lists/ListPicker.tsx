import { useState } from 'react'
import ListPickerRow from '@/components/lists/ListPickerRow'

const FAKE_LISTS = [
  { id: 1, name: 'Friday night', movieCount: 7 },
  { id: 2, name: 'Date night ideas with a very long name', movieCount: 12 },
  { id: 3, name: 'Horror marathon', movieCount: 20 },
]

export default function ListPicker() {
  const [checkedIds, setCheckedIds] = useState<number[]>([])

  const toggle = (id: number, checked: boolean) =>
    setCheckedIds((ids) => (checked ? [...ids, id] : ids.filter((i) => i !== id)))

  return (
    <div className="flex flex-col p-1.5">
      {FAKE_LISTS.map((list) => (
        <ListPickerRow
          key={list.id}
          list={list}
          checked={checkedIds.includes(list.id)}
          onCheckedChange={(checked) => toggle(list.id, checked)}
        />
      ))}
    </div>
  )
}
