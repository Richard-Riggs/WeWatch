import { Clapperboard } from 'lucide-react'

import Wordmark from '@/components/layout/Wordmark'

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-2xl">
      <Clapperboard className="size-6" />
      <Wordmark className="-translate-y-0.5" />
    </div>
  )
}
