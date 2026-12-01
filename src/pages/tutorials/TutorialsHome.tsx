import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import { TUTORIALS } from '@/data/mock/tutorials'
import type { VideoTutorial } from '@/types'
import {
  Search,
  Filter,
  ChevronDown,
  PlayCircle,
  Clock,
  Eye,
  Bookmark,
  BookmarkCheck,
  Star,
  ExternalLink,
  MoreHorizontal,
} from 'lucide-react'

type ViewMode = 'grid' | 'list'
type SortOption = 'recent' | 'popular' | 'duration' | 'title'

export function TutorialsHome() {
  const { savedTutorials, toggleSavedTutorial } = useAppStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [difficulty, setDifficulty] = useState<string>('all')
  const [sort, setSort] = useState<SortOption>('recent')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [showFilters, setShowFilters] = useState(false)

  const categories = useMemo(() => ['all', ...Array.from(new Set(TUTORIALS.map(t => t.category)))], [])
  const difficulties = useMemo(() => ['all', 'Beginner', 'Intermediate', 'Advanced'], [])

  const filteredTutorials = useMemo(() => {
    let result = TUTORIALS

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q)) ||
        t.creator.displayName.toLowerCase().includes(q)
      )
    }

    if (category !== 'all') {
      result = result.filter(t => t.category === category)
    }

    if (difficulty !== 'all') {
      result = result.filter(t => t.difficulty === difficulty)
    }

    // Sort
    switch (sort) {
      case 'popular':
        result = [...result].sort((a, b) => b.views - a.views)
        break
      case 'duration':
        result = [...result].sort((a, b) => {
          const parseDuration = (d: string) => {
            const parts = d.split(':').map(Number)
            return parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0]
          }
          return parseDuration(a.duration) - parseDuration(b.duration)
        })
        break
      case 'title':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'recent':
      default:
        result = [...result].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    }

    return result
  }, [search, category, difficulty, sort])

  const isBookmarked = (id: string) => savedTutorials.includes(id)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)]">Tutorials</h1>
          <p className="text-[var(--text-muted)] mt-1">Video tutorials from creators and educators</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={18} className="mr-1" />
            Filters
          </Button>
          <div className="flex items-center gap-1 border border-[var(--glass-border)] rounded-lg bg-[var(--glass-bg)] p-1">
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
            >
              <div className="grid grid-cols-2 gap-1 w-5 h-5">
                <div className="bg-[var(--accent)] rounded" />
                <div className="bg-[var(--accent)] rounded" />
                <div className="bg-[var(--accent)] rounded" />
                <div className="bg-[var(--accent)] rounded" />
              </div>
            </Button>
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              aria-label="List view"
            >
              <div className="space-y-1 w-5 h-5">
                <div className="h-1 bg-[var(--accent)] rounded w-full" />
                <div className="h-1 bg-[var(--accent)] rounded w-full" />
                <div className="h-1 bg-[var(--accent)] rounded w-full" />
              </div>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        className="glass rounded-xl p-4"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" size={18} />
            <input
              type="search"
              placeholder="Search tutorials..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value as SortOption)}
                className="appearance-none pl-4 pr-10 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              >
                <option value="recent">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="duration">Shortest First</option>
                <option value="title">A-Z</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none" size={16} />
            </div>

            {showFilters && (
              <>
                <div className="relative">
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="appearance-none pl-4 pr-10 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>
                        {c === 'all' ? 'All Categories' : c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none" size={16} />
                </div>

                <div className="relative">
                  <select
                    value={difficulty}
                    onChange={e => setDifficulty(e.target.value)}
                    className="appearance-none pl-4 pr-10 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  >
                    {difficulties.map(d => (
                      <option key={d} value={d}>
                        {d === 'all' ? 'All Levels' : d}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none" size={16} />
                </div>
              </>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Showing {filteredTutorials.length} of {TUTORIALS.length} tutorials
        </p>
      </motion.div>

      {/* Tutorial Grid/List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={cn(
          'space-y-4',
          viewMode === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : ''
        )}
      >
        {filteredTutorials.map((tutorial, index) => (
          <TutorialCard
            key={tutorial.id}
            tutorial={tutorial}
            index={index}
            viewMode={viewMode}
            isBookmarked={isBookmarked(tutorial.id)}
            onBookmark={toggleSavedTutorial}
          />
        ))}

        {filteredTutorials.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 glass rounded-xl">
            <PlayCircle className="text-[var(--text-faint)] mb-4" size={48} />
            <p className="text-[var(--text-muted)] text-center">No tutorials match your filters</p>
            <Button variant="secondary" className="mt-4" onClick={() => { setSearch(''); setCategory('all'); setDifficulty('all'); }}>
              Clear filters
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  )
}

function TutorialCard({
  tutorial,
  index,
  viewMode,
  isBookmarked,
  onBookmark,
}: {
  tutorial: VideoTutorial
  index: number
  viewMode: ViewMode
  isBookmarked: boolean
  onBookmark: (id: string) => void
}) {
  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.02 }}
        className="glass rounded-xl p-4 flex gap-4 hover:bg-[var(--accent-soft)] transition-colors group"
      >
        <div className="relative flex-shrink-0 w-48 aspect-video rounded-lg overflow-hidden" style={{ background: 'var(--glass-bg)' }}>
          {tutorial.thumbnailUrl ? (
            <img src={tutorial.thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <PlayCircle size={32} className="text-[var(--text-faint)]" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <PlayCircle size={36} className="text-white" />
          </div>
          <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
            {tutorial.duration}
          </span>
          {tutorial.featured && (
            <span className="absolute top-1 left-1 bg-[var(--accent)] text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
              <Star size={10} /> Featured
            </span>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="subtle" className="capitalize">{tutorial.difficulty}</Badge>
              <Badge variant="subtle">{tutorial.category}</Badge>
              {tutorial.trending && <Badge variant="default"><Star size={10} className="mr-1" /> Trending</Badge>}
            </div>
            <h3 className="font-semibold text-[var(--text)] mb-1 line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
              {tutorial.title}
            </h3>
            <p className="text-sm text-[var(--text-muted)] line-clamp-2 mb-2">{tutorial.description}</p>
            <div className="flex items-center gap-3 text-xs text-[var(--text-faint)]">
              <span className="flex items-center gap-1"><Avatar name={tutorial.creator.displayName} size={20} src={tutorial.creator.avatarUrl} /> {tutorial.creator.displayName}</span>
              <span className="flex items-center gap-1"><Eye size={12} /> {formatNumber(tutorial.views)} views</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {tutorial.duration}</span>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--glass-border)]">
            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onBookmark(tutorial.id); }}>
              {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </Button>
            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); }}>
              <ExternalLink size={16} />
            </Button>
            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); }}>
              <MoreHorizontal size={16} />
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      className="glass rounded-xl overflow-hidden group hover:shadow-[var(--shadow-lg)] transition-shadow"
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: 'var(--glass-bg)' }}>
        {tutorial.thumbnailUrl ? (
          <img src={tutorial.thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle size={56} className="text-[var(--text-faint)]" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <PlayCircle size={48} className="text-white" />
        </div>
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {tutorial.duration}
        </span>
        {(tutorial.featured || tutorial.trending) && (
          <div className="absolute top-2 left-2 flex gap-1">
            {tutorial.featured && (
              <Badge variant="default" className="flex items-center gap-1"><Star size={10} /> Featured</Badge>
            )}
            {tutorial.trending && (
              <Badge variant="default" className="flex items-center gap-1"><Star size={10} /> Trending</Badge>
            )}
          </div>
        )}
        <button
          className="absolute top-2 right-2 p-1.5 rounded-full glass-strong opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => { e.stopPropagation(); onBookmark(tutorial.id); }}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {isBookmarked ? <BookmarkCheck size={16} className="text-[var(--accent)]" /> : <Bookmark size={16} />}
        </button>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="subtle" className="capitalize">{tutorial.difficulty}</Badge>
          <Badge variant="subtle">{tutorial.category}</Badge>
        </div>
        <h3 className="font-semibold text-[var(--text)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
          {tutorial.title}
        </h3>
        <p className="text-sm text-[var(--text-muted)] line-clamp-2">{tutorial.description}</p>
        <div className="flex items-center gap-3 pt-2 border-t border-[var(--glass-border)]">
          <Avatar name={tutorial.creator.displayName} size={28} src={tutorial.creator.avatarUrl} />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-[var(--text)] truncate">{tutorial.creator.displayName}</p>
            <p className="text-xs text-[var(--text-faint)] flex items-center gap-1">
              <Eye size={10} /> {formatNumber(tutorial.views)} views · {timeAgo(tutorial.publishedAt)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}