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
  color = 'var(--accent)',
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-[var(--glass-bg)]', className)}
      style={{ height: size }}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${pct}%`, background: color }}
      />
      {showLabel && (
        <span className="sr-only">{Math.round(pct)}%</span>
      )}
    </div>
  )
}

export function RadialProgress({
  value,
  max = 100,
  size = 120,
  stroke = 10,
  children,
}: {
  value: number
  max?: number
  size?: number
  stroke?: number
  children?: React.ReactNode
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--glass-bg)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}
