import { useState, useRef, useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import { ChevronDown } from 'lucide-react'

interface DropdownItem {
  label: string
  onClick: () => void
  icon?: ReactNode
  danger?: boolean
  disabled?: boolean
}

interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  align?: 'start' | 'end'
  className?: string
}

export function Dropdown({ trigger, items, align = 'start', className }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      <div
        className="inline-flex items-center gap-1.5"
        onClick={() => setOpen((o) => !o)}
      >
        {trigger}
        <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={cn(
              'absolute z-20 mt-1.5 min-w-[180px] glass-strong rounded-xl py-1.5 shadow-glass-lg border',
              align === 'start' ? 'left-0' : 'right-0'
            )}
          >
            {items.map((item, i) => (
              <button
                key={i}
                disabled={item.disabled}
                onClick={() => {
                  item.onClick()
                  setOpen(false)
                }}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--accent-soft)]',
                  item.danger && 'text-red-400 hover:bg-red-500/10',
                  item.disabled && 'opacity-50 pointer-events-none'
                )}
              >
                {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface MenuProps {
  items: DropdownItem[]
  open: boolean
  onClose: () => void
  className?: string
}

export function Menu({ items, open, onClose, className }: MenuProps) {
  if (!open) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className={cn('absolute z-20 min-w-[180px] glass-strong rounded-xl py-1.5 shadow-glass-lg border', className)}
      role="menu"
    >
      {items.map((item, i) => (
        <button
          key={i}
          disabled={item.disabled}
          onClick={() => {
            item.onClick()
            onClose()
          }}
          className={cn(
            'w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--accent-soft)]',
            item.danger && 'text-red-400 hover:bg-red-500/10',
            item.disabled && 'opacity-50 pointer-events-none'
          )}
          role="menuitem"
        >
          {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
          {item.label}
        </button>
      ))}
    </motion.div>
  )
}