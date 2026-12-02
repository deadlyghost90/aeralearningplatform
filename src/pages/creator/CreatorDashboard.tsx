import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { CURRENT_USER, MOCK_USERS } from '@/data/mock/users'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import { Badge } from '@/components/ui/badge'
import {
  Folder,
  BarChart3,
  Users,
  Award,
  Clock,
  Rocket,
  Palette,
} from 'lucide-react'

export function CreatorDashboard() {
  const { skillsCreated, totalXP, streak } = useAppStore()
  const navigate = useNavigate()

  const userCreatedSkills = MOCK_USERS[0].skillsCompleted
    ? MOCK_USERS[0].skillsCompleted.map((id: string) =>
        id.startsWith('skill-') ? id : `skill-${id}`
      )
    : []

  const user = MOCK_USERS[0]

  // Calculate earnings from skills
  const totalEarnings = user.createdProjects?.reduce(
    (sum: number, proj: any) => sum + (proj.xpEarned || 0),
    0
  ) || 0

  // Recent activity
  const recentActivity = [
    {
      id: '1',
      type: 'project_published',
      title: 'Web Development Masterclass',
      description: 'Published your first interactive course',
      xp: 500,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: '2',
      type: 'skill_mastered',
      title: 'React Fundamentals',
      description: 'Completed React fundamentals skill',
      xp: 300,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: '3',
      type: 'project_published',
      title: 'Data Science Basics',
      description: 'Published data science course',
      xp: 400,
      timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    },
  ]

  const rankForXp = user.xpProgress
    ? {
        current: {
          name: 'Apprentice',
          minXp: 0,
        },
        next: {
          name: 'Journeyman',
          minXp: 1000,
        },
      }
    : {
        current: { name: 'Novice', minXp: 0 },
        next: { name: 'Apprentice', minXp: 500 },
      }

  const { current, next, nextMin } = rankForXp(user.xpProgress ?? 0)

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      {/* Header */}
      <header className="py-8 lg:py-12 border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Dashboard
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">
                Creator Studio Overview
              </p>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/creator/overview')}
              >
                Overview
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/creator/publish')}
              >
                Create <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

          {/* Overview Section */}
          <div className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]">
            <h2 className="font-semibold text-[var(--text)] mb-4">Progress Summary</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Total XP Earned</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  {formatNumber(totalXP)}
                </p>
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-sm">Skills Created</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  {skillsCreated}
                </p>
              </div>
            </div>

            <Progress
              value={totalXP}
              max={current.minXp + 500}
              size={10}
            />
            <div className="flex items-center justify-between mt-3 text-xs text-[var(--text-muted)]">
              <span>{current.name}</span>
              <span>{next.name}</span>
            </div>
          </div>

          {/* Recent Activity Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Recent Activity</h2>

            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * i }}
                  className="glass-strong rounded-xl p-5 border border-[var(--glass-border)] flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{ background: 'from-indigo-500 to-violet-500' }}
                  >
                    {activity.type === 'project_published' ? <Folder size={24} /> : <Award size={24} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-[var(--text)]">
                      {activity.title}
                    </h4>
                    <p className="text-sm text-[var(--text-muted)]">
                      {activity.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-xs text-[var(--text-muted)]">
                    {timeAgo(activity.timestamp)}
                  </div>
                  <span className="text-[var(--accent)] font-medium">
                    +{activity.xp} XP
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Community Reach Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Community Reach</h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Total Learners</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  {Math.floor(Math.random() * 5000) + 1000}
                </p>
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-sm">Total XP Distributed</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  {formatNumber(totalXP * 10)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Average Completion Rate</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  73%
                </p>
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-sm">Student Satisfaction</p>
                <p className="text-2xl font-bold text-[var(--text)]">
                  4.8/5.0
                </p>
              </div>
            </div>
          </motion.section>

          {/* Earned Revenue Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Earnings</h2>

            <div className="mt-4">
              <p className="text-[var(--text-muted)] text-sm">Total Earnings</p>
              <p className="text-3xl font-extrabold text-[var(--text)]">
                ${totalEarnings.toLocaleString()}
              </p>
            </div>

            <Progress
              value={totalXP}
              max={2000}
              size={10}
            />
            <p className="text-xs text-[var(--text-muted)] mt-2">
              Level {current.name.toLowerCase()}
            </p>
          </motion.section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:w-80">

          {/* Rank & Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Current Rank</p>
                <h3 className="text-xl font-bold text-[var(--text)]">
                  {current.name}
                </h3>
              </div>
              <Badge variant="pill" className="text-sm">
                {current.name}
              </Badge>
            </div>

            <div className="relative mx-auto mb-4" style={{ width: 120, height: 120 }}>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600" />
              <div className="relative">
                <div className="absolute -inset-2 rounded-full bg-[var(--accent)]/20 opacity-75" />
                <div className="relative">
                  <div className="mx-auto w-12 h-12 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                    <Rocket size={32} className="text-[var(--accent)]" />
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {user.username || 'Creator'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-[var(--text-muted)]">
              <div className="flex justify-between">
                <span>XP in rank</span>
                <span className="font-medium text-[var(--text)]">
                  {formatNumber(totalXP - current.minXp)} / {formatNumber(nextMin - current.minXp)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Level</span>
                <span className="font-medium text-[var(--text)]">
                  {current.name}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Skills Sold Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Skills Sold</h3>

            <div className="space-y-3">
              {[3, 7, 2, 5].map((num, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-lg p-3 bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                    <Award size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text)]">
                      {num} skills sold
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      This month
                    </p>
                  </div>
                  <span className="text-xs text-[var(--accent)]">
                    ${(num * 15).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Settings Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Settings</h3>

            <div className="space-y-3">
              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/creator/settings')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Palette size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Account Settings
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Profile, payment info, and preferences
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/creator/overview')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <ArrowRight size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Back to Overview
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Dashboard summary
                  </p>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}