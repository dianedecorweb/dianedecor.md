import { cn } from '@/lib/utils'

/**
 * Static placeholder block. Deliberately not animated — a pulsing grid is one of
 * the effects this design explicitly rules out.
 */
export default function Skeleton({ className }) {
  return <div className={cn('rounded-[4px] bg-line/70', className)} aria-hidden="true" />
}

/** The portfolio card skeleton, matching ProjectCard's real dimensions. */
export function ProjectCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <Skeleton className="mx-auto mt-3 h-3 w-1/2" />
    </div>
  )
}
