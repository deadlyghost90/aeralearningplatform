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
  ...props
}: {
  className?: string
  blur?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  refraction?: boolean
  specular?: boolean
  shadow?: boolean
  border?: boolean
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
        }),
        ...(specular && {
          // Specular highlight simulated via gradient overlay
          maskImage: 'var(--glass-specular)',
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
    primary: 'bg-aera-indigo-500 text-white shadow-sm hover:opacity-90',
    secondary:
      'glass text-[var(--text)] hover:bg-aera-indigo-100 hover:text-[var(--text)]',
    ghost:
      'text-[var(--text-muted)] hover:bg-aera-indigo-100 hover:text-[var(--text)]',
    outline:
      'border border-aera-indigo-300 text-[var(--text)] hover:bg-aera-indigo-100',
    link: 'text-aera-indigo-500 hover:opacity-80 p-0',
  }

  const sizeStyles = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4',
    lg: 'h-12 px-6 text-base',
    icon: 'h-9 w-9 p-0',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aera-indigo-500 focus-visible:ring-offset-[var(--bg)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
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
          ? 'bg-aera-indigo-100 text-aera-indigo-500'
          : 'text-aera-text-muted hover:bg-aera-glass-soft hover:text-aera-text',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}