import { cn } from '@/utils/cn'

/**
 * Premium Glass Panel component
 * Liquid glass effect with controlled refraction and specular highlights
 * Used for elevated surfaces throughout the application
 */
export function GlassPanel({
  className,
  blur = 'lg',
  refraction = true,
  specular = true,
  shadow = true,
  border = true,
  elevation = true,
  ...props
}: {
  className?: string
  blur?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  refraction?: boolean
  specular?: boolean
  shadow?: boolean
  border?: boolean
  elevation?: boolean
  children: React.ReactNode
}) {
  const blurMap: Record<string, string> = {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  }

  return (
    <div
      className={cn(
        'rounded-2xl',
        border && 'border border-border/50',
        shadow && 'shadow-shadow-lg',
        refraction && 'refraction-enabled',
        specular && 'specular-enabled',
        elevation && 'elevation-enabled',
        blurMap[blur] && `backdrop-blur-[${blurMap[blur]}]`,
        className
      )}
      style={{
        background:
          border
            ? 'var(--glass-subtle)'
            : 'var(--glass-subtle-2)',
        ...(refraction && {
          // Subtle refractive distortion via background position animation
          backgroundImage: 'var(--glass-refraction)',
          backgroundSize: '200% 200%',
          backgroundPosition: '0% 0%',
        }),
        ...(specular && {
          // Specular highlight simulated via gradient overlay
          maskImage: 'var(--glass-specular)',
          maskImageThreshold: '0.8',
        }),
        ...(elevation && {
          // Subtle elevation glow
          boxShadow: 'var(--glass-elevation-shadow, 0 1px 2px rgba(0,0,0,0.05))',
        }),
      }}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Glass Button — premium interactive control
 * Combines liquid glass aesthetics with meaningful interactivity
 */
export function GlassButton({
  className,
  variant: buttonVariant = 'primary',
  size: buttonSize = 'md',
  ...props
}: {
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'link'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  children: React.ReactNode
}) {
  const variantStyles = {
    primary:
      'bg-aera-indigo-500 text-white shadow-sm hover:opacity-90 hover:bg-aera-indigo-600 transition-colors',
    secondary:
      'glass text-[var(--text)] hover:bg-aera-indigo-100 hover:text-[var(--text)] transition-colors',
    ghost:
      'text-[var(--text-muted)] hover:bg-aera-indigo-100 hover:text-[var(--text)] transition-colors',
    outline:
      'border border-aera-indigo-300 text-[var(--text)] hover:bg-aera-indigo-100 transition-colors',
    link: 'text-aera-indigo-500 hover:opacity-80 p-0',
  }

  const sizeStyles = {
    sm: 'h-8 px-3 text-xs rounded-sm',
    md: 'h-10 px-4 rounded-lg',
    lg: 'h-12 px-6 rounded-xl text-base',
    icon: 'h-9 w-9 p-0 rounded-full',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aera-indigo-500 focus-visible:ring-offset-[var(--bg)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] active:shadow-none',
        variantStyles[buttonVariant],
        sizeStyles[buttonSize],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

/**
 * Gradient Border — for emphasizing important elements
 * Uses the indigo/violet gradient from the Aera brand
 */
export function GradientBorder({
  className,
  ...props
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl overflow-hidden',
        'bg-gradient-to-br from-aera-indigo-500 to-aera-violet-500',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Spotlight Effect — for floating navigation and important controls
 * Subtle glow that follows mouse movement or provides hover emphasis
 */
export function Spotlight({
  className,
  intensity = 0.3,
  ...props
}: {
  className?: string
  intensity?: number
  children: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden',
        className
      )}
      style={{
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          background:
            'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(91, 95, 240, ' +
            intensity +
            ', transparent 40%)',
          opacity: 0,
          transition: 'opacity 0.2s ease-out',
        },
      }}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Liquid Navigation Item — for floating/animated navigation
 * Features smooth hover transitions and glass morphism
 */
export function LiquidNavItem({
  className,
  active = false,
  ...props
}: {
  className?: string
  active?: boolean
  children: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'relative flex items-center gap-3 rounded-xl px-4 py-2.5 transition-all duration-200',
        active
          ? 'bg-aera-indigo-100 text-aera-indigo-500 ring-1 ring-aera-indigo-500/20'
          : 'text-aera-text-muted hover:bg-aera-glass-soft hover:text-aera-text hover:ring-1 hover:ring-aera-indigo-500/20',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}