import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS, SKILL_CATEGORIES } from '@/data/mock/skills'
import { TUTORIALS } from '@/data/mock/tutorials'
import { TOOLS } from '@/data/mock/tools'
import { MOCK_CREATORS } from '@/data/mock/creators'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  Search,
  BookOpen,
  PlayCircle,
  Wrench,
  Users,
  Clock,
  Star,
  X,
} from 'lucide-react'

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const { recentSearches, addRecentSearch, clearRecentSearches } = useAppStore()
  const [input, setInput] = useState(q)

  useEffect(() => {
    setInput(q)
  }, [q])

  const submit = (value: string) => {
    const next = value.trim()
    if (next) addRecentSearch(next)
    const p = new URLSearchParams(params)
    if (next) p.set('q', next)
    else p.delete('q')
    setParams(p, { replace: true })
  }

  const clear = () => {
    setParams({}, { replace: true })
    setInput('')
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const match = (...fields: (string | undefined)[]) =>
      fields.some((f) => f && f.toLowerCase().includes(needle))

    return {
      skills: needle
        ? SKILLS.filter((s) => match(s.title, s.category, s.description, s.icon))
        : SKILLS.slice(0, 6),
      tutorials: needle
        ? TUTORIALS.filter((t) => match(t.title, t.category, t.description, ...t.tags))
        : TUTORIALS.slice(0, 6),
      tools: needle ? TOOLS.filter((t) => match(t.name, t.description, t.language)) : TOOLS.slice(0, 6),
      creators: needle
        ? MOCK_CREATORS.filter((c) => match(c.displayName, c.username, c.bio, c.rank))
        : MOCK_CREATORS.slice(0, 4),
    }
  }, [q])

  const totalResults =
    results.skills.length + results.tutorials.length + results.tools.length + results.creators.length

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      <div className="flex flex-col">
        {/* Search bar */}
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
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit(input)}
                placeholder="Search skills, tutorials, tools, and creators..."
                className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder-[var(--text-faint)]"
              />
              {input && (
                <button onClick={() => setInput('')} aria-label="Clear">
                  <X size={16} className="text-[var(--text-faint)]" />
                </button>
              )}
            </div>
            <Button
              onClick={() => submit(input)}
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
                  onClick={() => submit(r)}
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
            {!results.skills.length && !results.tutorials.length && !results.tools.length && !results.creators.length && (
              <div className="text-center">
                <Search size={32} className="mx-auto text-[var(--text-faint)] mb-3" />
                <p className="text-[var(--text-muted)]">No results for "{q}"</p>
                <Button variant="secondary" className="mt-4" onClick={() => clear()}>
                  Clear search
                </Button>
              </div>
            )}

            {results.skills.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-3">Skills</h3>
                {results.skills.map((s) => (
                  <Link
                    key={s.id}
                    to={`/skills/${s.id}`}
                    className="glass flex items-center gap-4 rounded-lg p-3 hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-lg text-white"
                      style={{ background: s.gradient }}
                    >
                      {s.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[var(--text)]">{s.title}</p>
                      <p className="truncate text-xs text-[var(--text-faint)]">
                        {s.category} • {s.estimatedTime}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <Users size={12} /> {formatNumber(s.learners)}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {results.tutorials.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-3">Tutorials</h3>
                {results.tutorials.map((t) => (
                  <Link
                    key={t.id}
                    to={`/tutorials/${t.id}`}
                    className="glass flex items-center gap-4 rounded-lg p-3 hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div
                      className="relative flex h-10 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--glass-bg)]"
                    >
                      <PlayCircle size={20} className="text-[var(--text-faint)]" />
                      <span
                        className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px] text-white"
                      >
                        {t.duration}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[var(--text)]">{t.title}</p>
                      <p className="truncate text-xs text-[var(--text-faint)]">
                        {t.creator.displayName} • {timeAgo(t.publishedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <Star size={12} /> {formatNumber(t.views)}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {results.tools.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-3">Tools</h3>
                {results.tools.map((t) => (
                  <div
                    key={t.id}
                    className="glass flex items-center gap-4 rounded-lg p-3"
                  >
                    <div
                      className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Wrench size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[var(--text)]">{t.name}</p>
                      <p className="truncate text-xs text-[var(--text-faint)]">{t.description}</p>
                    </div>
                    <Badge variant="subtle">{t.language}</Badge>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <Star size={12} /> {formatNumber(t.stars)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {results.creators.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-3">Creators</h3>
                {results.creators.map((c) => (
                  <div key={c.id} className="glass flex items-center gap-4 rounded-lg p-3">
                    <Avatar name={c.displayName} size={40} src={c.avatarUrl} />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 font-medium text-[var(--text)]">
                        {c.displayName}
                        {c.verified && <Badge variant="default">verified</Badge>}
                      </p>
                      <p className="truncate text-xs text-[var(--text-faint)]">@{c.username}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <BookOpen size={12} /> {c.skillsPublished}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <PlayCircle size={12} /> {c.tutorialsPublished}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-faint)]">
                      <Users size={12} /> {formatNumber(c.followers)}
                    </div>
                  </div>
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
            <h2 className="text-lg font-semibold text-[var(--text)] mb-2">Explore</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Browse trending content or start a search above.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <QuickLink to="/skills" icon={<BookOpen size={18} />} label="All skills" />
              <QuickLink to="/tutorials" icon={<PlayCircle size={18} />} label="All tutorials" />
              <QuickLink to="/xp" icon={<Clock size={18} />} label="Leaderboard" />
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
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