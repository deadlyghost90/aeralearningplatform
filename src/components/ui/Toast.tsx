import { useState, useCallback, createContext, useContext, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import { X } from 'lucide-react'
import { Button } from './Button'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  type: ToastType
  title: string
  body?: string
  action?: { label: string; onClick: () => void }
}

interface ToastContextValue {
  toasts: Toast[]
  addToast: (t: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((t: Omit<Toast, 'id'>) => {
    setToasts((prev) => [...prev, { ...t, id: `toast-${Date.now()}` }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <Toaster toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

function Toaster({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  const colors = {
    success: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    error: 'bg-red-500/15 border-red-500/30 text-red-400',
    info: 'bg-[var(--accent-soft)] border-[var(--accent)]/30 text-[var(--accent)]',
    warning: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 w-80 md:w-96 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 50, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={cn(
              'pointer-events-auto glass-strong rounded-xl p-4 flex items-start gap-3 border',
              colors[t.type]
            )}
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium">{t.title}</p>
              {t.body && <p className="text-sm opacity-80 mt-0.5">{t.body}</p>}
              {t.action && (
                <Button size="sm" variant="outline" onClick={t.action.onClick} className="mt-2">
                  {t.action.label}
                </Button>
              )}
            </div>
            <button
              onClick={() => onRemove(t.id)}
              className="shrink-0 opacity-60 hover:opacity-100 text-sm p-0.5"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}