import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

interface TooltipProps {
  content: ReactNode
  children: ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  delay?: number
}

const sideClasses = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

export function Tooltip({ content, children, side = 'top', delay = 200 }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  let timeout: ReturnType<typeof setTimeout>

  const show = () => {
    timeout = setTimeout(() => setVisible(true), delay)
  }
  const hide = () => {
    clearTimeout(timeout)
    setVisible(false)
  }

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              'absolute z-20 glass-strong rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap text-[var(--text-muted)] shadow-glass pointer-events-none',
              sideClasses[side]
            )}
          >
            {content}
            <div
              className={cn(
                'absolute w-0 h-0 border-4 border-transparent',
                side === 'top' && 'bottom-[-8px] left-1/2 -translate-x-1/2 border-t-[var(--glass-bg)]',
                side === 'bottom' && 'top-[-8px] left-1/2 -translate-x-1/2 border-b-[var(--glass-bg)]',
                side === 'left' && 'right-[-8px] top-1/2 -translate-y-1/2 border-l-[var(--glass-bg)]',
                side === 'right' && 'left-[-8px] top-1/2 -translate-y-1/2 border-r-[var(--glass-bg)]'
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}