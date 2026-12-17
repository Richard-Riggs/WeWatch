import MoviePoster from '@/components/movies/MoviePoster'

const SLOTS = 4

type Props = {
  posterPaths: (string | null)[]
  movieCount: number
}

export default function ListPosterStrip({ posterPaths, movieCount }: Props) {
  const hiddenCount = movieCount - SLOTS + 1
  return (
    <div className="hidden grid-cols-4 gap-1.5 md:grid">
      {Array.from({ length: SLOTS }, (_, i) =>
        i < movieCount ? (
          <div key={i} className="relative">
            <MoviePoster posterPath={posterPaths[i] ?? null} sizes="80px" />
            {i === SLOTS - 1 && movieCount > SLOTS && (
              <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/60 font-semibold">
                +{hiddenCount}
              </div>
            )}
          </div>
        ) : (
          <div
            key={i}
            className="aspect-2/3 rounded-md border border-dashed border-foreground/15"
          />
        )
      )}
    </div>
  )
}
