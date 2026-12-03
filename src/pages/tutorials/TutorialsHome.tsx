import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { TUTORIALS } from '@/data/mock/tutorials'
import type { VideoTutorial } from '@/types'
import { Button } from '@/components/ui/Button'
import { formatNumber } from '@/utils/format'
import {
  PlayCircle,
  BookOpen,
  Clock,
  Zap,
  Users,
  Star,
  Eye,
  Search,
  X,
  Wrench,
}
} from 'lucide-react'

export function TutorialsHome() {
  const { recentSearches, addRecentSearch, clearRecentSearches } = useAppStore()
  const [q, setQ] = useState('')
  const allTutorials = TUTORIALS
  const filteredTutorials = allTutorials.filter((tutorial) => {
    const searchable = [tutorial.title, tutorial.description, tutorial.category, ...tutorial.tags]
      .join(' ')
      .toLowerCase()
    return searchable.includes(q.trim().toLowerCase())
  })

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      <div className="flex flex-col">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
          className="glass-strong rounded-2xl p-6 mb-8 border border-[var(--glass-border)]"
        >
          <div className="flex items-center gap-3">
            <div className="glass flex flex-1 items-center gap-3 rounded-lg px-4 py-2.5 focus-within:ring-2 focus-within:ring-[var(--accent)]">
              <Search size={18} className="shrink-0 text-[var(--text-faint)]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tutorials..."
                className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder-[var(--text-faint)]"
              />
              {q && (
                <button onClick={() => setQ('')} aria-label="Clear">
                  <X size={16} className="text-[var(--text-faint)]" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              onClick={() => { if (q.trim()) addRecentSearch(q.trim()) }}
              className="glass-strong rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300"
            >
              Search
            </Button>
          </div>
        </motion.div>

        {!q && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.1 }}
            className="glass-strong rounded-xl p-4 mb-6 border border-[var(--glass-border)]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[var(--text-faint)]">Recent:</span>
              {recentSearches.map((r) => (
                <button
                  key={r}
                  onClick={() => setQ(r)}
                  className="glass rounded-full px-3 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                >
                  {r}
                </button>
              ))}
              <button
                onClick={clearRecentSearches}
                className="text-xs text-[var(--text-faint)] hover:text-[var(--text)]"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}

        {q && (
          <div className="mt-6 glass-strong rounded-2xl p-6 border border-[var(--glass-border)]">
            <div className="flex items-center gap-2 mb-4">
              <Eye size={20} className="text-[var(--accent)]" />
              <span className="text-sm font-medium text-[var(--text)]">Results for "{q}"</span>
            </div>

            {filteredTutorials.length === 0 && (
              <div className="text-center">
                <Search size={32} className="mx-auto text-[var(--text-faint)] mb-3" />
                <p className="text-[var(--text-muted)]">No results for "{q}"</p>
                <Button variant="secondary" className="mt-4" onClick={() => setQ('')}>
                  Clear search
                </Button>
              </div>
            )}

            {filteredTutorials.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTutorials.map((t) => (
                  <Link
                    key={t.id}
                    to={`/tutorials/${t.id}`}
                    className="glass rounded-lg p-5 flex items-center gap-4 hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div
                      className="flex h-12 w-14 items-center justify-center rounded-lg text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent), #7c3aed)' }}
                    >
                      <TutorialIcon t={t} size={28} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-[var(--text)] truncate">{t.title}</h3>
                      <p className="text-xs text-[var(--text-faint)]">
                        {t.duration} • {t.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-faint)]">
                      <Star size={14} /> {formatNumber(t.views)}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {!q && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="glass-strong rounded-2xl p-8 mb-8 border border-[var(--glass-border)]"
          >
            <h2 className="text-lg font-semibold text-[var(--text)] mb-2">Explore Tutorials</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Browse trending content or start a search above.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <QuickLink to="/tutorials" icon={<PlayCircle size={18} />} label="All tutorials" />
              <QuickLink to="/xp" icon={<Clock size={18} />} label="Leaderboard" />
              <QuickLink to="/creator" icon={<Users size={18} />} label="Creator Studio" />
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
}

function TutorialIcon({ t, size }: { t: VideoTutorial; size: number }) {
  const icons: Record<string, React.ElementType> = {
    react: PlayCircle,
    typescript: BookOpen,
    css: Zap,
    node: Wrench,
    solidjs: Star,
  }
  const Icon = icons[t.tags[0]?.toLowerCase()] || BookOpen
  return <Icon size={size} className="text-[var(--text-faint)]" />
}

function QuickLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  const navigate = useNavigate()
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
      className="glass flex items-center gap-3 rounded-lg p-4 text-left hover:bg-[var(--accent-soft)]"
      onClick={() => navigate(to)}
    >
      <span className="text-[var(--accent)]">{icon}</span>
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
    </motion.button>
  )
}