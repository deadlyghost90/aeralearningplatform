import { cn } from '@/utils/cn'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
}

export function Skeleton({ className, variant = 'text', width, height, ...props }: SkeletonProps) {
  const base = 'animate-pulse rounded bg-[var(--accent-soft)]'
  const variants = {
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }
  return (
    <div
      className={cn(base, variants[variant], className)}
      style={{ width, height }}
      {...props}
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="glass-strong rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="flex-1 space-y-2">
          <Skeleton width="40%" />
          <Skeleton width="60%" />
        </div>
      </div>
      <Skeleton variant="rectangular" height={160} />
      <div className="flex items-center gap-3">
        <Skeleton width={80} />
        <Skeleton width={80} />
        <Skeleton width={80} />
      </div>
    </div>
  )
}

export function SkillCardSkeleton() {
  return (
    <div className="glass-strong rounded-xl overflow-hidden">
      <Skeleton variant="rectangular" height={160} className="w-full" />
      <div className="p-4 space-y-3">
        <Skeleton width="70%" />
        <Skeleton width="40%" />
        <Skeleton width="100%" height={60} variant="rectangular" />
        <div className="flex items-center gap-2">
          <Skeleton variant="circular" width={32} height={32} />
          <Skeleton width="50%" />
        </div>
      </div>
    </div>
  )
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-strong rounded-xl p-4 flex items-center gap-4">
          <Skeleton variant="circular" width={48} height={48} />
          <div className="flex-1 space-y-2">
            <Skeleton width="50%" />
            <Skeleton width="30%" />
          </div>
          <Skeleton width={80} variant="rectangular" height={28} />
        </div>
      ))}
    </div>
  )
}