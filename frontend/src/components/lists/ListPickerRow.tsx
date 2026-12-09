import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

type Props = {
  list: { id: number; name: string; movieCount: number }
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export default function ListPickerRow({ list, checked, onCheckedChange }: Props) {
  return (
    <Label className="h-10 gap-3 rounded-md px-2.5 font-normal hover:bg-accent">
      <Checkbox
        className="size-5 rounded-[5px]"
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
      <span className="min-w-0 flex-1 truncate leading-5">{list.name}</span>
      <span className="text-xs text-muted-foreground tabular-nums">{list.movieCount}/20</span>
    </Label>
  )
}
