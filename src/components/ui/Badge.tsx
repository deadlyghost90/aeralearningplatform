import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-aera-indigo-100 text-aera-indigo-500',
        subtle: 'bg-aera-surface-light-2 text-aera-text-muted',
        success: 'bg-emerald-500/15 text-emerald-500',
        warning: 'bg-amber-500/15 text-amber-500',
        danger: 'bg-red-500/15 text-red-500',
        outline: 'border border-aera-indigo-300 text-aera-text-muted',
        pill: 'px-3 py-1.5 rounded-full border border-aera-indigo-300/20 text-aera-text',
        ghost: 'text-aera-text-muted hover:bg-aera-indigo-50/20',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-0.5 text-xs',
        lg: 'px-4 py-1 text-sm',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
)

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { badgeVariants }