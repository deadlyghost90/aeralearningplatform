import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { cn } from '@/utils/cn'

interface ActivityChartProps {
  data: { day: string; xp: number }[]
  height?: number
  color?: string
  className?: string
}

export function ActivityChart({ data, height = 180, color = 'var(--accent)', className }: ActivityChartProps) {
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="var(--glass-border)" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: 'var(--text-faint)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-faint)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            hide={true}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border)',
              borderRadius: 12,
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            }}
            labelStyle={{ color: 'var(--text)', fontWeight: 600 }}
            formatter={(value: number) => [`+${value} XP`, 'XP']}
          />
          <Area
            type="monotone"
            dataKey="xp"
            stroke={color}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#activityGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

interface RadialChartProps {
  value: number
  max: number
  size?: number
  strokeWidth?: number
  children?: React.ReactNode
  color?: string
  trackColor?: string
}

export function RadialChart({
  value,
  max,
  size = 120,
  strokeWidth = 8,
  children,
  color = 'var(--accent)',
  trackColor = 'var(--glass-border)',
}: RadialChartProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" style={{ transformOrigin: 'center' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'center', filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}