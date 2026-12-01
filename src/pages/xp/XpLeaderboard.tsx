import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, type ElementType } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import { Card, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Progress } from '@/components/ui/Progress'
import { cn } from '@/utils/cn'
import { MOCK_USERS, CURRENT_USER } from '@/data/mock/users'
import { DAILY_CHALLENGES, WEEKLY_CHALLENGES } from '@/data/mock/challenges'
import type { User, Challenge } from '@/types'
import {
  Trophy,
  Zap,
  Flame,
  Target,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Award,
  Star,
  Medal,
  Crown,
  Sparkles,
  Filter,
  ChevronDown,
  CheckCircle,
  Users,
} from 'lucide-react'

type Tier = { name: string; minXp: number; color: string; icon: ElementType }

const TIERS: Tier[] = [
  { name: 'Bronze', minXp: 0, color: 'from-amber-700 to-amber-900', icon: Medal },
  { name: 'Silver', minXp: 1000, color: 'from-slate-400 to-slate-600', icon: Award },
  { name: 'Gold', minXp: 5000, color: 'from-yellow-400 to-yellow-600', icon: Trophy },
  { name: 'Platinum', minXp: 15000, color: 'from-purple-400 to-purple-600', icon: Crown },
  { name: 'Diamond', minXp: 50000, color: 'from-cyan-400 to-blue-600', icon: Sparkles },
]

function getTier(xp: number): Tier {
  let tier = TIERS[0]
  for (const t of TIERS) {
    if (xp >= t.minXp) tier = t
  }
  return tier
}

export function XpLeaderboard() {
  const { xp, currentUser } = useAppStore()
  const [tab, setTab] = useState<'overview' | 'leaderboard' | 'challenges' | 'achievements'>('overview')
  const [leaderboardFilter, setLeaderboardFilter] = useState<'global' | 'friends' | 'weekly'>('global')
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)

  const userStreak = currentUser.streak

  const currentTier = getTier(xp)
  const nextTier = TIERS[TIERS.indexOf(currentTier) + 1]
  const tierProgress = nextTier
    ? ((xp - currentTier.minXp) / (nextTier.minXp - currentTier.minXp)) * 100
    : 100

  // Leaderboard data
  const sortedUsers = useMemo<User[]>(() => {
    return [...MOCK_USERS].sort((a, b) => b.totalXp - a.totalXp)
  }, [])

  const weeklySortedUsers = useMemo<User[]>(() => {
    return [...MOCK_USERS].sort((a, b) => b.weeklyXp - a.weeklyXp)
  }, [])

  const friendUsers = useMemo<User[]>(() => {
    const friendIds = ['u1', 'u2', 'u4', 'u5']
    return [...MOCK_USERS]
      .filter((u) => friendIds.includes(u.id))
      .sort((a, b) => b.totalXp - a.totalXp)
  }, [])

  const getLeaderboardData = () => {
    switch (leaderboardFilter) {
      case 'friends':
        return friendUsers
      case 'weekly':
        return weeklySortedUsers
      default:
        return sortedUsers
    }
  }

  const leaderboardData = getLeaderboardData()

  const completedSkills = currentUser.skillsCompleted

  const challenges: Challenge[] = [...DAILY_CHALLENGES, ...WEEKLY_CHALLENGES]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">XP & Leaderboard</h1>
          <p className="mt-1 text-[var(--text-muted)]">
            Track your progress, compete with others, and earn rewards
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="subtle" className="flex items-center gap-1">
            <Zap size={12} className="text-[var(--accent)]" />
            {xp.toLocaleString()} XP
          </Badge>
          <Badge variant="subtle" className="flex items-center gap-1">
            <Flame size={12} className="text-amber-400" />
            {userStreak} day streak
          </Badge>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass-strong rounded-xl p-1"
      >
        <div className="flex gap-1" role="tablist">
          {([
            { id: 'overview', label: 'Overview', icon: Target },
            { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
            { id: 'challenges', label: 'Challenges', icon: Flame },
            { id: 'achievements', label: 'Achievements', icon: Award },
          ] as const).map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                tab === t.id
                  ? 'bg-[var(--accent)] text-white shadow-lg'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)]'
              )}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {tab === 'overview' && (
            <OverviewTab
              userXp={xp}
              userStreak={userStreak}
              currentTier={currentTier}
              nextTier={nextTier}
              tierProgress={tierProgress}
              completedSkills={completedSkills}
            />
          )}
          {tab === 'leaderboard' && (
            <LeaderboardTab
              data={leaderboardData}
              filter={leaderboardFilter}
              onFilterChange={setLeaderboardFilter}
              showDropdown={showFilterDropdown}
              setShowDropdown={setShowFilterDropdown}
            />
          )}
          {tab === 'challenges' && <ChallengesTab challenges={challenges} />}
          {tab === 'achievements' && <AchievementsTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function OverviewTab({
  userXp,
  userStreak,
  currentTier,
  nextTier,
  tierProgress,
  completedSkills,
}: {
  userXp: number
  userStreak: number
  currentTier: Tier
  nextTier: Tier | undefined
  tierProgress: number
  completedSkills: number
}) {
  const Icon = currentTier.icon

  return (
    <div className="space-y-6">
      {/* Tier Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative glass-strong rounded-2xl overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${currentTier.color})` }}
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-white/70 text-sm uppercase tracking-wide">Current Tier</span>
                <Icon className="text-white" size={32} />
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">{currentTier.name}</h2>
              <p className="text-white/80 max-w-md">
                {nextTier
                  ? `${Math.round(tierProgress)}% to ${nextTier.name} (${nextTier.minXp.toLocaleString()} XP)`
                  : 'Maximum tier achieved!'}
              </p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/80 font-medium">Tier Progress</span>
                <span className="text-white font-bold">{Math.round(tierProgress)}%</span>
              </div>
              <Progress value={tierProgress} max={100} size={8} color="white" className="bg-white/20" />
              {nextTier && (
                <p className="mt-2 text-white/70 text-sm">
                  {Math.max(nextTier.minXp - userXp, 0)} XP to reach {nextTier.name}
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          title="Total XP"
          value={userXp.toLocaleString()}
          icon={Zap}
          iconColor="text-[var(--accent)]"
          trend={{ value: '+1,250', label: 'this week', positive: true }}
        />
        <StatCard
          title="Current Streak"
          value={`${userStreak} days`}
          icon={Flame}
          iconColor="text-amber-400"
          trend={{ value: '+3', label: 'days', positive: true }}
        />
        <StatCard
          title="Skills Completed"
          value={completedSkills}
          icon={Award}
          iconColor="text-yellow-400"
          trend={{ value: '+2', label: 'this month', positive: true }}
        />
        <StatCard
          title="Weekly Rank"
          value="#247"
          icon={TrendingUp}
          iconColor="text-emerald-400"
          trend={{ value: '+12', label: 'positions', positive: true }}
        />
      </motion.div>

      {/* Activity Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-strong rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <CardTitle className="text-lg">Weekly XP Activity</CardTitle>
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: 'var(--accent)' }} />
            </span>
            This Week
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: 'var(--text-faint)' }} />
            </span>
            Last Week
          </div>
        </div>
        <WeeklyActivityChart />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-strong rounded-xl p-6"
      >
        <CardTitle className="text-lg mb-4">Quick Actions</CardTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ActionButton icon={Target} label="Start Learning" onClick={() => { window.location.href = '/skills' }} />
          <ActionButton icon={Flame} label="Daily Challenge" onClick={() => {}} />
          <ActionButton icon={Trophy} label="Join Tournament" onClick={() => {}} />
          <ActionButton icon={Users} label="Invite Friends" onClick={() => {}} />
        </div>
      </motion.div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon: Icon,
  iconColor,
  trend,
}: {
  title: string
  value: string | number
  icon: ElementType
  iconColor: string
  trend?: { value: string; label: string; positive: boolean }
}) {
  return (
    <Card className="glass-strong p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-muted)] mb-1">{title}</p>
          <p className="text-2xl font-bold text-[var(--text)]">{value}</p>
          {trend && (
            <div
              className="mt-2 flex items-center gap-1 text-sm"
              style={{ color: trend.positive ? 'var(--success)' : 'var(--danger)' }}
            >
              <span className="flex items-center gap-0.5">
                {trend.positive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {trend.value}
              </span>
              <span className="text-[var(--text-faint)]">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', iconColor)}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  )
}

function ActionButton({ icon: Icon, label, onClick }: { icon: ElementType; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="glass p-4 rounded-lg text-left hover:bg-[var(--accent-soft)] transition-colors group"
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] mb-3 group-hover:scale-110 transition-transform">
        <Icon size={20} />
      </div>
      <p className="font-medium text-[var(--text)]">{label}</p>
    </button>
  )
}

function WeeklyActivityChart() {
  // Simple bar chart using divs
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const thisWeek = [320, 450, 280, 520, 380, 650, 420]
  const lastWeek = [280, 380, 320, 420, 400, 580, 350]
  const maxVal = Math.max(...thisWeek, ...lastWeek)

  return (
    <div className="flex items-end justify-around h-48 gap-2 px-2">
      {days.map((day, i) => (
        <div key={day} className="flex-1 flex flex-col items-center gap-2 max-w-20">
          <div className="flex flex-col items-center gap-1 flex-1 justify-end w-full">
            <div
              className="w-full rounded-t transition-all hover:scale-y-105"
              style={{ height: `${(thisWeek[i] / maxVal) * 100}%`, background: 'var(--accent)' }}
              title={`${days[i]}: ${thisWeek[i]} XP`}
            />
            <div
              className="w-full rounded-t opacity-50"
              style={{ height: `${(lastWeek[i] / maxVal) * 100}%`, background: 'var(--text-faint)' }}
              title={`${days[i]} (last week): ${lastWeek[i]} XP`}
            />
          </div>
          <span className="text-xs text-[var(--text-faint)]">{day}</span>
        </div>
      ))}
    </div>
  )
}

function LeaderboardTab({
  data,
  filter,
  onFilterChange,
  showDropdown,
  setShowDropdown,
}: {
  data: User[]
  filter: string
  onFilterChange: (v: 'global' | 'friends' | 'weekly') => void
  showDropdown: boolean
  setShowDropdown: (v: boolean) => void
}) {
  const filterOptions = [
    { value: 'global', label: 'Global' },
    { value: 'friends', label: 'Friends' },
    { value: 'weekly', label: 'This Week' },
  ]

  return (
    <div className="space-y-6">
      {/* Filter Dropdown */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <CardTitle className="text-lg">Leaderboard</CardTitle>
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] hover:bg-[var(--accent-soft)] transition-colors"
          >
            <Filter size={16} className="text-[var(--text-muted)]" />
            <span className="text-sm font-medium">
              {filterOptions.find((f) => f.value === filter)?.label}
            </span>
            <ChevronDown size={14} className={cn('text-[var(--text-faint)]', showDropdown && 'rotate-180')} />
          </button>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full right-0 mt-2 w-40 glass-strong rounded-xl border border-[var(--glass-border)] shadow-lg z-20 py-1"
            >
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onFilterChange(opt.value as 'global' | 'friends' | 'weekly')
                    setShowDropdown(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--accent-soft)]"
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Leaderboard List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass-strong rounded-xl overflow-hidden"
      >
        <div className="grid grid-cols-[48px_1fr_80px_100px] gap-4 px-4 py-3 text-xs font-medium text-[var(--text-faint)] border-b border-[var(--glass-border)] hidden md:grid">
          <span>Rank</span>
          <span>User</span>
          <span>XP</span>
          <span>Streak</span>
        </div>
        <div className="divide-y divide-[var(--glass-border)]">
          {data.map((user, index) => (
            <LeaderboardRow
              key={user.id}
              user={user}
              rank={index + 1}
              isCurrent={user.id === CURRENT_USER.id}
            />
          ))}
        </div>
      </motion.div>

      {/* Podium (mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="md:hidden space-y-4"
      >
        <h4 className="font-semibold text-[var(--text)]">Top 3</h4>
        <div className="flex items-end justify-center gap-4 relative">
          {data.slice(0, 3).map((user, i) => (
            <div
              key={user.id}
              className="flex flex-col items-center"
              style={{ transform: `translateY(${i === 0 ? 0 : i === 1 ? 24 : 40}px)`, zIndex: 3 - i }}
            >
              <div className="relative">
                <Avatar name={user.displayName} size={i === 0 ? 72 : i === 1 ? 56 : 48} src={user.avatarUrl} />
                <div
                  className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full text-white text-sm font-bold"
                  style={{
                    background:
                      i === 0
                        ? 'linear-gradient(135deg, #fbbf24, #f59e0b)'
                        : i === 1
                          ? 'linear-gradient(135deg, #9ca3af, #6b7280)'
                          : 'linear-gradient(135deg, #f59e0b, #d97706)',
                  }}
                >
                  #{i + 1}
                </div>
              </div>
              <p className="mt-2 font-medium text-[var(--text)] text-center max-w-[100px] truncate">
                {user.displayName}
              </p>
              <p className="text-xs text-[var(--text-muted)]">{user.totalXp.toLocaleString()} XP</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function LeaderboardRow({ user, rank, isCurrent }: { user: User; rank: number; isCurrent: boolean }) {
  const medals: Record<number, ElementType> = {
    1: Crown,
    2: Award,
    3: Medal,
  }
  const MedalIcon = medals[rank]

  return (
    <div
      className={cn(
        'grid grid-cols-[48px_1fr_80px_100px] gap-4 px-4 py-3 items-center',
        isCurrent && 'bg-[var(--accent-soft)]/50'
      )}
    >
      <div className="flex items-center justify-center">
        {MedalIcon ? (
          <MedalIcon
            size={24}
            className={cn(
              rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-slate-400' : 'text-amber-600'
            )}
          />
        ) : (
          <span className="font-bold text-[var(--text-muted)]">#{rank}</span>
        )}
      </div>
      <div className="flex items-center gap-3 min-w-0">
        <Avatar name={user.displayName} size={36} src={user.avatarUrl} />
        <div className="min-w-0">
          <p className={cn('font-medium truncate', isCurrent && 'text-[var(--accent)]')}>
            {user.displayName}
          </p>
          <p className="text-xs text-[var(--text-faint)] truncate">@{user.username}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 font-semibold text-[var(--text)]">
        <Zap size={14} className="text-[var(--accent)]" />
        {user.totalXp.toLocaleString()}
      </div>
      <div className="flex items-center gap-1 text-[var(--text-muted)]">
        <Flame size={14} className="text-amber-400" />
        {user.streak}d
      </div>
    </div>
  )
}

function ChallengesTab({ challenges }: { challenges: Challenge[] }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge, i) => {
          const completed = challenge.progress >= challenge.target
          return (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-strong rounded-xl p-6 relative overflow-hidden group"
            >
              <div
                className="absolute top-0 right-0 w-24 h-24 opacity-10"
                style={{ background: 'var(--accent)' }}
              />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="subtle" className="capitalize">
                    {challenge.period}
                  </Badge>
                  <Badge variant={completed ? 'success' : 'subtle'} className="flex items-center gap-1">
                    {completed ? (
                      <>
                        <CheckCircle size={10} /> Completed
                      </>
                    ) : (
                      <>
                        <Flame size={10} /> In Progress
                      </>
                    )}
                  </Badge>
                </div>
                <h3 className="font-semibold text-[var(--text)] text-lg">{challenge.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{challenge.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <Zap size={12} /> {challenge.rewardXp} XP
                  </span>
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <Target size={12} /> {challenge.progress}/{challenge.target}
                  </span>
                </div>
                <Progress value={challenge.progress} max={challenge.target} size={6} color="var(--accent)" />
                <Button
                  className="w-full"
                  variant={completed ? 'secondary' : 'primary'}
                  disabled={completed}
                >
                  {completed ? (
                    <>
                      <CheckCircle size={16} className="mr-1" /> Completed
                    </>
                  ) : (
                    <>
                      <Target size={16} className="mr-1" /> Continue Challenge
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function AchievementsTab() {
  const achievements = [
    { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson', icon: Target, unlocked: true, rarity: 'common' },
    { id: 'streak-7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: Flame, unlocked: true, rarity: 'rare' },
    { id: 'streak-30', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: Flame, unlocked: false, rarity: 'epic' },
    { id: 'skills-5', name: 'Polymath', description: 'Complete 5 skills', icon: Award, unlocked: true, rarity: 'rare' },
    { id: 'skills-10', name: 'Renaissance Learner', description: 'Complete 10 skills', icon: Trophy, unlocked: false, rarity: 'epic' },
    { id: 'xp-10k', name: 'XP Hunter', description: 'Earn 10,000 XP', icon: Zap, unlocked: true, rarity: 'rare' },
    { id: 'xp-50k', name: 'XP Legend', description: 'Earn 50,000 XP', icon: Sparkles, unlocked: false, rarity: 'legendary' },
    { id: 'social-1', name: 'Community Member', description: 'Make your first post', icon: Users, unlocked: true, rarity: 'common' },
    { id: 'creator-1', name: 'Content Creator', description: 'Publish your first skill', icon: Star, unlocked: false, rarity: 'epic' },
    { id: 'perfect-week', name: 'Perfect Week', description: 'Complete a lesson every day for a week', icon: Medal, unlocked: false, rarity: 'rare' },
  ]

  const rarityStyles: Record<string, string> = {
    common: 'from-gray-500 to-gray-600',
    rare: 'from-blue-500 to-blue-600',
    epic: 'from-purple-500 to-purple-600',
    legendary: 'from-yellow-500 via-orange-500 to-red-500',
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {achievements.map((achievement, i) => {
          const AIcon = achievement.icon
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              className={cn(
                'glass-strong rounded-xl p-6 relative overflow-hidden group',
                !achievement.unlocked && 'opacity-50'
              )}
            >
              <div
                className="absolute inset-0 opacity-5"
                style={{ background: `linear-gradient(135deg, ${rarityStyles[achievement.rarity]})` }}
              />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl" style={{ background: achievement.unlocked ? 'var(--accent-soft)' : 'var(--glass-bg)' }}>
                    <AIcon
                      size={24}
                      className={cn(
                        achievement.unlocked ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
                      )}
                    />
                  </div>
                  <Badge variant="subtle" className="text-xs capitalize">
                    {achievement.rarity}
                  </Badge>
                </div>
                <h4 className="font-semibold text-[var(--text)]">{achievement.name}</h4>
                <p className="text-sm text-[var(--text-muted)]">{achievement.description}</p>
                {achievement.unlocked && (
                  <div className="flex items-center gap-1 text-xs text-emerald-400">
                    <CheckCircle size={12} /> Unlocked
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
