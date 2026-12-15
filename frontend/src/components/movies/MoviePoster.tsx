import { Film } from 'lucide-react'
import { cn } from 'cn'
import { useState } from 'react'

type Props = {
  posterPath: string | null
  className?: string
  sizes?: string
}

export default function MoviePoster({
  posterPath,
  className,
  sizes = '(min-width:1280px) 200px, (min-width:1024px) 20vw, (min-width:768px) 25vw, (min-width:640px) 33vw, 50vw',
}: Props) {
  const src = (size: number) => `https://image.tmdb.org/t/p/w${size}${posterPath} ${size}w`
  const srcSet = [185, 342, 500].map((size) => src(size)).join(', ')
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div
      className={cn(
        'aspect-2/3 overflow-hidden rounded-md bg-muted outline-1 -outline-offset-1 outline-foreground/10 transition-[outline-color] hover:outline-foreground/30',
        className
      )}
    >
      {posterPath && !imageFailed ? (
        <img
          className="size-full rounded-md object-cover outline-1 -outline-offset-1 outline-foreground/10"
          srcSet={srcSet}
          alt=""
          loading="lazy"
          onError={() => setImageFailed(true)}
          sizes={sizes}
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <Film className="size-1/4 text-muted-foreground opacity-50" strokeWidth={1} aria-hidden />
        </div>
      )}
    </div>
  )
}
