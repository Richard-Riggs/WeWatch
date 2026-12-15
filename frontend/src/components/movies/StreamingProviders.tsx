import type { WatchProvider } from '@/types/watchProvider'
import ServiceLogo from '@/components/movies/ServiceLogo'
import { Skeleton } from '@/components/ui/skeleton'

type Props = {
  providers?: WatchProvider[]
  loading: boolean
}

export default function StreamingProviders({ providers, loading }: Props) {
  if (!providers && !loading) return null

  return (
    <section>
      <h3 className="mb-2.5 text-sm font-semibold md:mb-3">Streaming on</h3>
      {!providers ? (
        <div className="flex gap-4">
          <Skeleton className="h-7 w-28 md:h-8" />
          <Skeleton className="h-7 w-24 md:h-8" />
        </div>
      ) : providers.length ? (
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {providers.map((provider) => (
            <li key={provider.id} className="flex items-center gap-2 text-[13px] md:text-sm">
              <ServiceLogo logoPath={provider.logoPath} className="size-7 rounded-md md:size-8" />
              {provider.name}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Not on a streaming service in the US</p>
      )}
      <p className="mt-2 text-xs text-muted-foreground md:mt-2.5">Powered by JustWatch</p>
    </section>
  )
}
