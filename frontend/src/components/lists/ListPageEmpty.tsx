import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'

export default function ListPageEmpty() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <h2 className="text-lg font-semibold">No movies yet</h2>
      <p className="text-sm text-muted-foreground">
        Find movies on Discover and tap the bookmark to save them here.
      </p>
      <Link to="/discover" className={buttonVariants({ size: 'lg', className: 'mt-3' })}>
        <Plus data-icon="inline-start" />
        Add movies
      </Link>
    </div>
  )
}
