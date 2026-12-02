import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

/**
 * Premium Glass Card — liquid glass variant with subtle refraction
 * Used throughout the application for elevated surfaces
 */
export function GlassCard({
  className,
  interactive = false,
  shadow = 'md',
  ...props
}: {
  className?: string
  interactive?: boolean
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  children: React.ReactNode
}) {
  const shadowMap: Record<string, string> = {
    none: '0 0 0 1px var(--glass-border-strong), 0 1px 2px rgba(16,24,40,0.06)',
    sm: '0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 8px 32px rgba(0,0,0,0.12)',
  }

  return (
    <div
      className={cn(
        'glass-card rounded-2xl',
        interactive &&
          'cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glass-lg',
        shadow && `shadow-${shadow}`,
        className
      )}
      style={{
        background: 'var(--glass-card-subtle)',
        border: '1px solid var(--glass-border-strong)',
        ...(shadow === 'lg' && {
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        }),
      }}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * CardHeader — enhanced with proper typography
 */
export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col gap-2 p-6', className)} {...props}>
      {children}
    </div>
  )
}

/**
 * CardTitle — strong heading typography
 */
export function CardTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-lg font-semibold text-aera-text', className)} {...props}>
      {children}
    </h3>
  )
}

/**
 * CardDescription — muted body text
 */
export function CardDescription({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-aera-text-muted', className)} {...props}>
      {children}
    </p>
  )
}

/**
 * CardContent — padded content area
 */
export function CardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props}>{children}</div>
}

/**
 * CardAction — action area at the bottom of a card
 */
export function CardAction({
  className,
  children,
}: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>
}