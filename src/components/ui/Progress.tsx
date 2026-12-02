import { cn } from '@/utils/cn'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  size?: number
  showLabel?: boolean
  color?: string
}

export function Progress({
  value,
  max = 100,
  className,
  size = 8,
  showLabel = false,
  color = 'var(--aera-indigo-500)',
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-aera-surface-light-2', className)}
      style={{ height: size }}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-500 ease-out bg-gradient-to-r from-aera-indigo-500 to-aera-violet-500',
          `bg-[${color}]`
        )}
        style={{ width: `${pct}%` }}
      />
      {showLabel && (
        <span className="sr-only">{Math.round(pct)}%</span>
      )}
    </div>
  )
}

interface RadialProgressProps {
  value: number
  max?: number
  size?: number
  stroke?: number
  children?: React.ReactNode
  color?: string
  trackColor?: string
}

export function RadialProgress({
  value,
  max = 100,
  size = 120,
  stroke = 10,
  children,
  color = 'var(--aera-indigo-500)',
  trackColor = 'var(--aera-glass-subtle)',
}: RadialProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
        <div className="text-xs text-aera-text-faint">{Math.round(pct)}%</div>
      </div>
    </div>
  )
}