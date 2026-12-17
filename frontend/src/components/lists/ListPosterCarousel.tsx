import { ScrollArea } from '@base-ui/react/scroll-area'
import MoviePoster from '@/components/movies/MoviePoster'

const EMPTY_SLOTS = 3

type Props = {
  posterPaths: (string | null)[]
}

export default function ListPosterCarousel({ posterPaths }: Props) {
  return (
    <ScrollArea.Root className="group/carousel -mx-3 md:hidden">
      <div className="scroll-fade-x transition-[--scroll-fade-s,--scroll-fade-e] duration-200 [--fade:--spacing(6)] group-data-overflow-x-end/carousel:[--scroll-fade-e:var(--fade)] group-data-overflow-x-start/carousel:[--scroll-fade-s:var(--fade)]">
        <ScrollArea.Viewport className="snap-x snap-mandatory scroll-px-3">
          <ScrollArea.Content>
            <ul className="flex gap-2 px-3">
              {posterPaths.length
                ? posterPaths.map((path, i) => (
                    // eslint-disable-next-line @eslint-react/no-array-index-key -- paths can repeat and never reorder
                    <li key={i} className="w-21 shrink-0 snap-start">
                      <MoviePoster posterPath={path} sizes="84px" />
                    </li>
                  ))
                : Array.from({ length: EMPTY_SLOTS }, (_, i) => (
                    <li
                      key={i}
                      className="aspect-2/3 w-21 shrink-0 rounded-md border border-dashed border-foreground/15"
                    />
                  ))}
            </ul>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </div>
    </ScrollArea.Root>
  )
}
