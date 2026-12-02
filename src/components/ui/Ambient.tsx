import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function Ambient() {
  const reduced = useRef(false)
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  if (reduced.current) return <div className="ambient" />

  return (
    <div
      className="ambient relative overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle floating orb — left top */}
      <motion.div
        className="absolute -top-40 -left-20 rounded-full blur-[80px]"
        style={{
          width: '320px',
          height: '320px',
          background:
            'radial-gradient(circle at 30% 20%, var(--aera-indigo-500) 0%, var(--aera-indigo-100) 70%, transparent 100%)',
          opacity: 0.35,
        }}
        animate={{ scale: [1, 1.05, 1], x: [0, 20, 0], y: [0, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Subtle floating orb — bottom right */}
      <motion.div
        className="absolute -bottom-52 -right-24 rounded-full blur-[70px]"
        style={{
          width: '280px',
          height: '280px',
          background:
            'radial-gradient(circle at 70% 80%, var(--aera-violet-400) 0%, var(--aera-surface-light-2) 100%)',
          opacity: 0.3,
        }}
        animate={{ scale: [1, 1.1, 1], x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      {/* Subtle gradient glow at center */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{
          width: '400px',
          height: '400px',
          background:
            'linear-gradient(135deg, var(--aera-indigo-500)/20 0%, var(--aera-violet-400)/10 50%, transparent 100%)',
          opacity: 0.25,
        }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Subtle accent orb — subtle pulsing */}
      <motion.div
        className="absolute -bottom-10 -left-10 rounded-full blur-[60px]"
        style={{
          width: '200px',
          height: '200px',
          background:
            'radial-gradient(circle at 50% 50%, var(--aera-indigo-500)/15 0%, transparent 70%)',
          opacity: 0.2,
        }}
        animate={{ opacity: [0.15, 0.25, 0.15], scale: [0.95, 1, 0.95] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}