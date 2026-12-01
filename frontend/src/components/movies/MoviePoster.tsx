type Props = {
  posterPath: string | null
}

export default function MoviePoster({ posterPath }: Props) {
  const src = (size: number) => `https://image.tmdb.org/t/p/w${size}${posterPath} ${size}w`
  const srcSet = [185, 342, 500].map((size) => src(size)).join(', ')

  return (
    <div className="bg-mutedoutline-1 aspect-2/3 overflow-hidden rounded-md -outline-offset-1 outline-foreground/10">
      <img
        className="size-full rounded-md object-cover outline-1 -outline-offset-1 outline-foreground/10"
        srcSet={srcSet}
        alt=""
        loading="lazy"
        sizes="(min-width:1280px) 200px, (min-width:1024px) 20vw, (min-width:768px) 25vw, (min-width:640px) 33vw, 50vw"
      />
    </div>
  )
}
