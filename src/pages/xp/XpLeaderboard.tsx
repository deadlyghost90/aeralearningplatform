import { useState, useEffect } from 'react'
import { motion, useScroll } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  ArrowLeft,
  Users,
  Star,
  Trophy,
  Medal,
  Clock,
  Zap,
  TrendingUp,
  Circle,
  Search,
  RefreshCw,
  UsersRound,
} from 'lucide-react'

export function XpLeaderboard() {
  const { users, addXp, setUsers } = useAppStore()
  const navigate = useNavigate()

  // Load users from store or use mock data
  const allUsers = users || [
    { id: '1', username: 'nova', displayName: 'Nova', xp: 4820, level: 7, avatar: '/avatars/1.jpg', streak: 14, skillsCompleted: 4 },
    { id: '2', username: 'sarah', displayName: 'Sarah Chen', xp: 4210, level: 6, avatar: '/avatars/2.jpg', streak: 10, skillsCompleted: 3 },
    { id: '3', username: 'mike', displayName: 'Mike Rodriguez', xp: 3850, level: 6, avatar: '/avatars/3.jpg', streak: 7, skillsCompleted: 3 },
    { id: '4', username: 'emma', displayName: 'Emma Williams', xp: 3620, level: 5, avatar: '/avatars/4.jpg', streak: 5, skillsCompleted: 2 },
    { id: '5', username: 'david', displayName: 'David Kim', xp: 3150, level: 5, avatar: '/avatars/5.jpg', streak: 3, skillsCompleted: 2 },
    { id: '6', username: 'lisa', displayName: 'Lisa Park', xp: 2980, level: 5, avatar: '/avatars/6.jpg', streak: 2, skillsCompleted: 2 },
    { id: '7', username: 'dani', displayName: 'Daniella', xp: 2760, level: 4, avatar: '/avatars/7.jpg', streak: 1, skillsCompleted: 1 },
    { id: '8', username: 'rakib', displayName: 'Rakib Hasan', xp: 2430, level: 4, avatar: '/avatars/8.jpg', streak: 0, skillsCompleted: 1 },
  ]

  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch = !q || user.username.toLowerCase().includes(q.toLowerCase()) || user.displayName.toLowerCase().includes(q.toLowerCase())
    const matchesFilter = filter === 'all' || filter === 'streak' ? user.streak > 0 : true
    return matchesSearch && matchesFilter
  })

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (filter === 'xp') return b.xp - a.xp
    if (filter === 'streak') return b.streak - a.streak
    return b.xp - a.xp // default by XP
  })

  const pageSize = 10
  const totalPages = Math.ceil(sortedUsers.length / pageSize)
  const currentPage = 1 // simplified - no pagination controls needed for now

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      <div className="flex flex-col">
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
                  Leaderboard
                </h1>
                <p className="mt-2 text-[var(--text-muted)]">
                  Who's climbing the ranks?
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Search */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', delay: 0.05 }}
                  className="glass flex items-center gap-2"
                >
                  <Search size={18} className="shrink-0 text-[var(--text-faint)]" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search users..."
                    className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder-[var(--text-faint)]"
                  />
                </motion.div>

                {/* Filter buttons */}
                <div className="flex gap-2">
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', delay: 0.05 }}
                    className={cn(
                      'glass rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300',
                      filter === 'xp' && 'bg-[var(--accent)] text-[var(--bg)]'
                    )}
                    onClick={() => setFilter('xp')}
                  >
                    XP
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', delay: 0.05 }}
                    className={cn(
                      'glass rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300',
                      filter === 'streak' && 'bg-[var(--accent)] text-[var(--bg)]'
                    )}
                    onClick={() => setFilter('streak')}
                  >
                    Streak
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', delay: 0.05 }}
                    className={cn(
                      'glass rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300',
                      filter === 'all' && 'bg-[var(--accent)] text-[var(--bg)]'
                    )}
                    onClick={() => setFilter('all')}
                  >
                    All
                  </motion.button>
                </div>
              </div>
            </motion.div>
            </div>
          </header>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
              className="grid gap-6 lg:grid-cols-[1fr_360px]"
            >

              {/* Leaderboard Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
                className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
              >
                <h2 className="font-semibold text-[var(--text)] mb-4">Leaderboard</h2>
                <p className="text-sm text-[var(--text-muted)] mb-6">
                  Top learners by XP and streak
                </p>

                <div className="overflow-x-auto">
                  <div className="grid grid-cols-7 min-w-max text-xs text-[var(--text-muted)] mb-4">
                    <div className="col-span-1 font-medium text-[var(--text)]">Rank</div>
                    <div className="col-span-2 font-medium text-[var(--text)]">User</div>
                    <div className="col-span-1 font-medium text-[var(--text)]">XP</div>
                    <div className="col-span-1 font-medium text-[var(--text)]">Level</div>
                    <div className="col-span-1 font-medium text-[var(--text)]">Streak</div>
                    <div className="col-span-1 font-medium text-[var(--text)]">Skills</div>
                  </div>

                  {sortedUsers.map((user, i) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.02 * i }}
                      className="glass rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--accent-soft)] transition-colors"
                    >
                      <div className="grid grid-cols-7 py-3">
                        <div className="col-span-1">{i + 1}</div>
                        <div className="col-span-2 flex items-center gap-2">
                          <Avatar name={user.displayName} size={32} src={user.avatar} />
                          <span className="font-medium text-[var(--text)]">{user.displayName}</span>
                        </div>
                        <div className="col-span-1">{formatNumber(user.xp)}</div>
                        <div className="col-span-1">
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-[var(--accent)]" />
                            <span>{user.level}</span>
                          </div>
                        </div>
                        <div className="col-span-1">
                          <div className="flex items-center gap-1">
                            <Clock size={12} className="text-[var(--text-faint)]" /> {user.streak}d
                          </div>
                        </div>
                        <div className="col-span-1">
                          <span className="text-[var(--text-faint)]">{user.skillsCompleted || 0}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* XP Breakdown Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
                className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
              >
                <h2 className="font-semibold text-[var(--text)] mb-4">XP Breakdown</h2>
                <p className="text-sm text-[var(--text-muted)] mb-6">
                  How learners earn XP
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass rounded-lg p-4 border border-[var(--glass-border)]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                        <Star size={20} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Skill completion</p>
                        <p className="text-xs text-[var(--text-muted)]">150 XP per skill</p>
                      </div>
                    </div>
                    <Progress value={50} max={100} size={6} color="var(--accent)" />
                    <p className="text-xs text-[var(--text-muted)]">50%</p>
                  </div>

                  <div className="glass rounded-lg p-4 border border-[var(--glass-border)]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-violet-600/20 flex items-center justify-center">
                        <Zap size={20} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Tutorial completion</p>
                        <p className="text-xs text-[var(--text-muted)]">100 XP per tutorial</p>
                      </div>
                    </div>
                    <Progress value={75} max={100} size={6} color="var(--accent)" />
                    <p className="text-xs text-[var(--text-muted)]">75%</p>
                  </div>

                  <div className="glass rounded-lg p-4 border border-[var(--glass-border)]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-purple-600/20 flex items-center justify-center">
                        <TrendingUp size={20} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Streak bonus</p>
                        <p className="text-xs text-[var(--text-muted)]">Daily rewards</p>
                      </div>
                    </div>
                    <Progress value={30} max={100} size={6} color="var(--accent)" />
                    <p className="text-xs text-[var(--text-muted)]">30%</p>
                  </div>

                  <div className="glass rounded-lg p-4 border border-[var(--glass-border)]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-pink-600/20 flex items-center justify-center">
                        <Users size={20} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Community</p>
                        <p className="text-xs text-[var(--text-muted)]">Social features</p>
                      </div>
                    </div>
                    <Progress value={20} max={100} size={6} color="var(--accent)" />
                    <p className="text-xs text-[var(--text-muted)]">20%</p>
                  </div>
                </div>
              </motion.div>

              {/* Achievements Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
                className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
              >
                <h2 className="font-semibold text-[var(--text)] mb-4">Recent Achievements</h2>
                <p className="text-sm text-[var(--text-muted)] mb-6">
                  Badges and milestones
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {/* XP Milestone */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', delay: 0.05 }}
                    className="glass rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                        <Zap size={32} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">XP Milestone</p>
                        <p className="text-sm text-[var(--text-muted)]">4,820 XP reached</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-muted)]">Nova</span>
                      <span className="text-[var(--accent)]">+500 XP</span>
                    </div>
                  </motion.div>

                  {/* Streak Milestone */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="glass rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                        <Clock size={32} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Streak Milestone</p>
                        <p className="text-sm text-[var(--text-muted)]">14-day streak</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-muted)]">Nova</span>
                      <span className="text-[var(--accent)]">+1 day</span>
                    </div>
                  </motion.div>

                  {/* Skill Mastered */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', delay: 0.15 }}
                    className="glass rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-purple-600/20 flex items-center justify-center">
                        <BookOpen size={32} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Skill Mastered</p>
                        <p className="text-sm text-[var(--text-muted)]">4 skills completed</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-muted)]">Nova</span>
                      <span className="text-[var(--accent)]">Next: React Advanced</span>
                    </div>
                  </motion.div>

                  {/* Level Up */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="glass rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-pink-600/20 flex items-center justify-center">
                        <Trophy size={32} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text)]">Level Up</p>
                        <p className="text-sm text-[var(--text-muted)]">Reached Level 7</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-muted)]">Nova</span>
                      <span className="text-[var(--accent)]">Next: Level 8</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
    </main>
  )
}