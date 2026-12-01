import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  Rocket,
  Plus,
  BookOpen,
  PlayCircle,
  Wrench,
  PencilLine,
  Trash2,
  Clock,
  Eye,
  Users,
  Sparkles,
} from 'lucide-react'

const KIND_META: Record<
  'skill' | 'tutorial' | 'tool',
  { label: string; icon: typeof BookOpen }
> = {
  skill: { label: 'Skill', icon: BookOpen },
  tutorial: { label: 'Tutorial', icon: PlayCircle },
  tool: { label: 'Tool', icon: Wrench },
}

export function CreatorDashboard() {
  const navigate = useNavigate()
  const { published, currentUser, removePublished, updatePublished } = useAppStore()

  const publishedCount = published.filter((p) => p.status === 'published').length
  const draftCount = published.filter((p) => p.status === 'draft').length
  const pendingCount = published.filter((p) => p.status === 'pending').length
  const total = published.length

  const totalViews = publishedCount * 1240 + draftCount * 380
  const totalFollowers = currentUser.level * 340

  const stats = [
    { label: 'Published', value: publishedCount, icon: Rocket },
    { label: 'In Review', value: pendingCount, icon: Clock },
    { label: 'Drafts', value: draftCount, icon: PencilLine },
    { label: 'Total Views', value: formatNumber(totalViews), icon: Eye },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-xl p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={currentUser.displayName} size={56} src={currentUser.avatarUrl} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[var(--text)]">Creator Studio</h1>
                <Badge variant="default">
                  <Sparkles size={12} className="mr-1" /> Creator
                </Badge>
              </div>
              <p className="text-sm text-[var(--text-muted)]">@{currentUser.username} • Level {currentUser.level}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate('/community')}>
              <Users size={16} className="mr-1" /> Community
            </Button>
            <Button onClick={() => navigate('/creator/publish/skill')}>
              <Plus size={16} className="mr-1" /> Create
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * i }}
          >
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-muted)]">{s.label}</span>
                <s.icon size={18} className="text-[var(--text-faint)]" />
              </div>
              <p className="mt-2 text-2xl font-bold text-[var(--text)]">{s.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Audience card */}
      <Card className="p-5">
        <CardTitle>Audience</CardTitle>
        <CardDescription className="mt-1">Estimated reach across your published content.</CardDescription>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Stat label="Followers" value={formatNumber(totalFollowers)} icon={Users} />
          <Stat label="Views (30d)" value={formatNumber(totalViews)} icon={Eye} />
          <Stat label="Engagement" value={`${(currentUser.level * 0.6).toFixed(1)}%`} icon={Sparkles} />
        </div>
      </Card>

      {/* Manage content */}
      <Card>
        <div className="flex items-center justify-between p-5 pb-0">
          <div>
            <CardTitle>Manage content</CardTitle>
            <CardDescription className="mt-1">Your skills, tutorials, and tools.</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/creator/publish/skill')}>
            <Plus size={14} className="mr-1" /> New
          </Button>
        </div>

        <div className="divide-y divide-[var(--glass-border)]">
          {total === 0 && (
            <div className="p-8 text-center text-sm text-[var(--text-muted)]">
              Nothing published yet. Create your first skill to get started.
            </div>
          )}
          {published.map((item) => {
            const meta = KIND_META[item.kind]
            const Icon = meta.icon
            return (
              <div key={item.id} className="flex items-center gap-4 p-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium text-[var(--text)]">{item.title}</p>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="truncate text-xs text-[var(--text-faint)]">
                    {item.subtitle} • {meta.label} • updated {timeAgo(item.updatedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {item.status !== 'published' && (
                    <button
                      onClick={() => updatePublished(item.id, { status: 'published' })}
                      className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                      aria-label="Publish"
                    >
                      <Rocket size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => navigate('/creator/publish/skill')}
                    className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    aria-label="Edit"
                  >
                    <PencilLine size={16} />
                  </button>
                  <button
                    onClick={() => removePublished(item.id)}
                    className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-400"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Quick links */}
      <div className="grid gap-4 sm:grid-cols-3">
        {(['skill', 'tutorial', 'tool'] as const).map((kind) => {
          const meta = KIND_META[kind]
          const Icon = meta.icon
          return (
            <Link
              key={kind}
              to={`/creator/publish/${kind}`}
              className={cn(
                'glass rounded-xl p-5 transition-colors hover:bg-[var(--accent-soft)]'
              )}
            >
              <Icon size={20} className="text-[var(--accent)]" />
              <p className="mt-3 font-semibold text-[var(--text)]">Publish a {meta.label.toLowerCase()}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Create and manage your {meta.label.toLowerCase()} content.
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function Stat({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Eye }) {
  return (
    <div className="glass rounded-lg p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[var(--text-muted)]">{label}</span>
        <Icon size={16} className="text-[var(--text-faint)]" />
      </div>
      <p className="mt-1.5 text-xl font-bold text-[var(--text)]">{value}</p>
    </div>
  )
}

function StatusBadge({ status }: { status: 'draft' | 'published' | 'pending' }) {
  const map = {
    published: 'success' as const,
    draft: 'subtle' as const,
    pending: 'warning' as const,
  }
  return <Badge variant={map[status]}>{status}</Badge>
}
