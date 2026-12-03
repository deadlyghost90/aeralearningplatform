import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

/**
 * Premium Glass Button — liquid glass aesthetic with meaningful interactivity
 * Part of the Aera visual identity system
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-2xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aera-indigo-500 focus-visible:ring-offset-[var(--bg)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] active:shadow-none',
  {
    variants: {
      variant: {
        primary:
          'bg-aera-indigo-500 text-white shadow-sm hover:opacity-90 hover:bg-aera-indigo-600 transition-colors',
        secondary:
          'glass text-[var(--text)] hover:bg-aera-indigo-100 hover:text-[var(--text)] transition-colors',
        danger:
          'bg-red-600 text-white shadow-sm hover:bg-red-700 transition-colors',
        ghost:
          'text-[var(--text-muted)] hover:bg-aera-indigo-100 hover:text-[var(--text)] transition-colors',
        outline:
          'border border-aera-indigo-300 text-[var(--text)] hover:bg-aera-indigo-100 transition-colors',
        link: 'text-aera-indigo-500 hover:opacity-80 p-0',
        subtle:
          'bg-aera-surface-light-2 rounded-xl hover:bg-aera-indigo-50/20 hover:text-aera-indigo-500 transition-colors',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-base',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = 'Button'

export { buttonVariants }