import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[var(--accent-soft)] text-[var(--accent)]',
        subtle: 'bg-[var(--glass-bg)] text-[var(--text-muted)]',
        success: 'bg-emerald-500/15 text-emerald-500',
        warning: 'bg-amber-500/15 text-amber-500',
        danger: 'bg-red-500/15 text-red-500',
        outline: 'border-[var(--glass-border)] text-[var(--text-muted)]',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
