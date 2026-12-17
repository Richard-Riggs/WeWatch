import { ScrollArea } from '@base-ui/react/scroll-area'
import { useState } from 'react'
import type { CastMember } from '@/types/movie'
import { Skeleton } from '@/components/ui/skeleton'

type Props = {
  cast?: CastMember[]
  loading: boolean
}

const photoClassName = 'mx-auto size-15 rounded-full md:size-18'
// On mobile names can wrap, so they always take two lines to keep the row's height steady
const nameClassName =
  'mt-1.5 text-xs leading-snug font-medium max-md:line-clamp-2 max-md:min-h-[2lh] md:mt-2 md:truncate md:text-[13px]'
const characterClassName = 'hidden truncate text-xs text-muted-foreground md:block'

export default function CastList({ cast, loading }: Props) {
  if (!cast?.length && !loading) return null

  return (
    <section>
      <h3 className="mb-2.5 text-sm font-semibold md:mb-3">Cast</h3>
      <ScrollArea.Root className="group/cast -mr-4 md:mr-0">
        <div className="scroll-fade-x transition-[--scroll-fade-s,--scroll-fade-e] duration-200 [--fade:--spacing(10)] group-data-overflow-x-end/cast:[--scroll-fade-e:var(--fade)] group-data-overflow-x-start/cast:[--scroll-fade-s:var(--fade)]">
          <ScrollArea.Viewport>
            <ScrollArea.Content className="md:min-w-0!">
              <ul className="flex gap-2 pr-4 md:grid md:grid-cols-6 md:pr-0 md:[&>li:nth-child(n+7)]:hidden">
                {cast
                  ? cast.map((member) => <CastItem key={member.id} member={member} />)
                  : Array.from({ length: 6 }, (_, i) => (
                      <li
                        key={i}
                        className="w-18 shrink-0 text-center md:w-auto"
                        aria-hidden="true"
                      >
                        <Skeleton className={photoClassName} />
                        <div className={nameClassName}>
                          <Skeleton className="inline-block h-3 w-14 align-middle" />
                          {'\u200b'}
                        </div>
                        <div className={characterClassName}>
                          <Skeleton className="inline-block h-2.5 w-12 align-middle" />
                          {'\u200b'}
                        </div>
                      </li>
                    ))}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
        </div>
      </ScrollArea.Root>
    </section>
  )
}

function CastItem({ member }: { member: CastMember }) {
  return (
    <li className="w-18 shrink-0 text-center md:w-auto">
      <CastPhoto member={member} />
      <div className={nameClassName}>{member.name}</div>
      {member.character && <div className={characterClassName}>{member.character}</div>}
    </li>
  )
}

function CastPhoto({ member }: { member: CastMember }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (!member.profilePath || imageFailed) {
    return (
      <div
        className={`${photoClassName} flex items-center justify-center bg-muted text-[15px] font-semibold text-muted-foreground md:text-lg`}
        aria-hidden="true"
      >
        {initials(member.name)}
      </div>
    )
  }

  return (
    <img
      className={`${photoClassName} bg-muted object-cover`}
      src={`https://image.tmdb.org/t/p/w185${member.profilePath}`}
      alt=""
      loading="lazy"
      onError={() => setImageFailed(true)}
    />
  )
}

function initials(name: string) {
  const words = name.split(/\s+/).filter(Boolean)
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
}
