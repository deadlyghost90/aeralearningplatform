import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS, SKILL_CATEGORIES } from '@/data/mock/skills'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Progress } from '@/components/ui/Progress'
import { formatNumber } from '@/utils/format'
import { cn } from '@/utils/cn'
import {
  Search,
  ChevronDown,
  TrendingUp,
  Star,
  Clock,
  Zap,
  Users,
  BookOpen,
  Hash,
} from 'lucide-react'

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'] as const

export function SkillsHome() {
  const { lessonProgress, addRecentSearch } = useAppStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [difficulty, setDifficulty] = useState<string>('All')
  const [sort, setSort] = useState<'popular' | 'recent' | 'xp' | 'progress'>('popular')

  const filteredSkills = useMemo(() => {
    let result = [...SKILLS]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'All') {
      result = result.filter((s) => s.category === category)
    }

    if (difficulty !== 'All') {
      result = result.filter((s) => s.difficulty === difficulty)
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'popular':
          return b.views - a.views
        case 'recent':
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
        case 'xp':
          return b.xpReward - a.xpReward
        case 'progress':
          const aProg = (lessonProgress[a.id]?.length ?? 0) / (a.chapters.flatMap((c) => c.lessons).length || 1)
          const bProg = (lessonProgress[b.id]?.length ?? 0) / (b.chapters.flatMap((c) => c.lessons).length || 1)
          return bProg - aProg
      }
    })

    return result
  }, [search, category, difficulty, sort, lessonProgress])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      addRecentSearch(search.trim())
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">Learn Skills</h1>
          <p className="mt-1 text-[var(--text-muted)]">
            Browse {SKILLS.length} hands-on paths across {SKILL_CATEGORIES.length} categories
          </p>
        </div>
      </motion.div>

      {/* Search & Filters */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass-strong rounded-xl p-4"
      >
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" size={18} />
            <input
              type="search"
              placeholder="Search skills, topics, categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterDropdown
              label={category === 'All' ? 'All Categories' : category}
              icon={Hash}
              options={['All', ...SKILL_CATEGORIES]}
              onSelect={setCategory}
            />
            <FilterDropdown
              label={difficulty === 'All' ? 'All Levels' : difficulty}
              icon={Star}
              options={['All', ...DIFFICULTIES]}
              onSelect={setDifficulty}
            />
            <FilterDropdown
              label={sort === 'popular' ? 'Popular' : sort === 'recent' ? 'Recent' : sort === 'xp' ? 'Most XP' : 'Progress'}
              icon={TrendingUp}
              options={[
                { value: 'popular', label: 'Most Popular' },
                { value: 'recent', label: 'Recently Added' },
                { value: 'xp', label: 'Highest XP' },
                { value: 'progress', label: 'My Progress' },
              ]}
              onSelect={(value) => setSort(value as 'popular' | 'recent' | 'xp' | 'progress')}
            />
          </div>
        </form>
      </motion.section>

      {/* Skills Grid */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[var(--text-muted)]">
            {filteredSkills.length} skill{filteredSkills.length !== 1 ? 's' : ''} found
          </p>
        </div>
        {filteredSkills.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} index={i} />
            ))}
          </div>
        ) : (
          <div className="glass-strong rounded-xl p-12 text-center">
            <Search className="mx-auto text-[var(--text-faint)] mb-3" size={48} />
            <p className="text-[var(--text-muted)]">No skills match your filters</p>
            <Button variant="secondary" className="mt-3" onClick={() => { setCategory('All'); setDifficulty('All'); setSearch(''); }}>
              Clear filters
            </Button>
          </div>
        )}
      </motion.section>
    </div>
  )
}

function FilterDropdown<T extends string | { value: string; label: string }>({
  label,
  icon: Icon,
  options,
  onSelect,
}: {
  label: string
  icon: React.ElementType
  options: T[]
  onSelect: (value: string) => void
}) {
  const [open, setOpen] = useState(false)
  const isObject = typeof options[0] === 'object'

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] hover:bg-[var(--accent-soft)] transition-colors"
      >
        <Icon size={16} className="text-[var(--text-muted)]" />
        <span className="text-sm font-medium">{label}</span>
        <ChevronDown size={14} className={cn('text-[var(--text-faint)]', open && 'rotate-180')} />
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full right-0 mt-2 w-48 glass-strong rounded-xl border border-[var(--glass-border)] shadow-lg z-20 py-1"
        >
          {options.map((opt) => {
            const value = isObject ? (opt as { value: string; label: string }).value : (opt as string)
            const displayLabel = isObject ? (opt as { value: string; label: string }).label : (opt as string)
            return (
              <button
                key={value}
                type="button"
                onClick={() => { onSelect(value); setOpen(false); }}
                className="w-full px-3 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--accent-soft)]"
              >
                {displayLabel}
              </button>
            )
          })}
        </motion.div>
      )}
    </div>
  )
}

function SkillCard({ skill, index }: { skill: typeof SKILLS[0]; index: number }) {
  const { lessonProgress } = useAppStore()
  const progress = lessonProgress[skill.id] ?? []
  const total = skill.chapters.flatMap((c) => c.lessons).length
  const pct = total > 0 ? Math.round((progress.length / total) * 100) : 0
  const started = progress.length > 0
  const completed = progress.length >= total && total > 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.3 }}
      className="glass-strong rounded-xl overflow-hidden group relative"
      onClick={() => window.location.href = `/skills/${skill.id}`}
    >
      <div className="relative h-40">
        <div className="absolute inset-0 bg-gradient-to-br" style={{ background: skill.gradient }} />
        {skill.featured && (
          <span className="absolute top-3 left-3">
            <Badge variant="default" className="text-xs"><Star size={10} className="mr-1" /> Featured</Badge>
          </span>
        )}
        {skill.trending && (
          <span className="absolute top-3 right-3 flex items-center gap-1 text-white text-xs">
            <TrendingUp size={10} /> Trending
          </span>
        )}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <Badge variant="default" className="text-lg px-4 py-2"><BookOpen size={16} className="mr-1" /> Completed</Badge>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: skill.gradient }}
          >
            <span className="text-white text-sm">{skill.icon}</span>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text)] truncate">{skill.title}</h3>
            <p className="text-xs text-[var(--text-faint)]">{skill.category}</p>
          </div>
        </div>
        <p className="text-sm text-[var(--text-muted)] line-clamp-2">{skill.shortDescription}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-faint)]">
          <span className="flex items-center gap-1"><Clock size={12} /> {skill.estimatedTime}</span>
          <span className="flex items-center gap-1"><Zap size={12} /> +{skill.xpReward} XP</span>
          <span className="flex items-center gap-1"><Users size={12} /> {formatNumber(skill.learners)} learners</span>
        </div>
        {started && !completed && (
          <Progress value={pct} max={100} size={4} className="mt-1" />
        )}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--glass-border)]">
          <Avatar name={skill.creator.displayName} size={28} />
          <Button size="sm" variant={started ? 'secondary' : 'primary'} className="w-[100px]">
            {completed ? 'Review' : started ? 'Continue' : 'Start'}
          </Button>
        </div>
      </div>
    </motion.article>
  )
}