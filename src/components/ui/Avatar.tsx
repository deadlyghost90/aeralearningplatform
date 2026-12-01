import { cn } from '@/utils/cn'
import { avatarHue, initials } from '@/utils/format'

interface AvatarProps {
  name: string
  src?: string
  size?: number
  className?: string
  ring?: boolean
}

export function Avatar({ name, src, size = 40, className, ring }: AvatarProps) {
  const hue = avatarHue(name)
  return (
    <div
      className={cn('relative shrink-0 select-none', className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center rounded-full font-semibold text-white"
          style={{
            background: `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${(hue + 40) % 360} 70% 45%))`,
            fontSize: size * 0.38,
            boxShadow: ring ? '0 0 0 2px var(--glass-bg)' : undefined,
          }}
        >
          {initials(name)}
        </div>
      )}
    </div>
  )
}
