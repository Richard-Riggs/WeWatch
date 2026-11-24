import PageHeading from '@/components/layout/PageHeading'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-6">
      <PageHeading
        className="mt-[6vh] md:mt-[12vh]"
        title="Nothing to see here!"
        description="The page you requested could not be found."
      />
      <Button className="w-full sm:w-auto" render={<a href="/"></a>}>
        Go to home page
      </Button>
    </div>
  )
}
