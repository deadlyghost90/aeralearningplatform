import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function Ambient() {
  const reduced = useRef(false)
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  if (reduced.current) return <div className="ambient" />

  return (
    <div className="ambient" aria-hidden="true">
      <motion.div
        className="absolute -top-40 -left-20 size-[640px] rounded-full bg-[var(--bg-accent-1)] opacity-50 blur-[90px]"
        animate={{ scale: [1, 1.08, 1], x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-52 -right-24 size-[520px] rounded-full bg-[var(--bg-accent-2)] opacity-50 blur-[90px]"
        animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] rounded-full bg-gradient-to-r from-[var(--accent)]/5 to-transparent opacity-30 blur-[120px]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}