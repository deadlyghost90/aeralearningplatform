import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS } from '@/data/mock/skills'
import { TUTORIALS } from '@/data/mock/tutorials'
import { POSTS } from '@/data/mock/community'
import { MOCK_USERS, rankForXp, levelForXp } from '@/data/mock/users'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  BookOpen,
  Flame,
  Target,
  Users,
  TrendingUp,
  ArrowRight,
  Clock,
  Zap,
  Star,
  Trophy,
  PenTool,
} from 'lucide-react'

const CURRENT_USER = MOCK_USERS[0]

export function Overview() {
  const { xp, lessonProgress, watchedTutorials } = useAppStore()
  const navigate = useNavigate()

  const { current, next, nextMin } = rankForXp(xp)
  const level = levelForXp(xp)
  const xpToNext = Math.max(0, nextMin - xp)
  const xpInRank = xp - current.minXp
  const xpNeededForRank = nextMin - current.minXp

  // Mock weekly activity data
  const weeklyData = [
    { day: 'Mon', xp: 120 },
    { day: 'Tue', xp: 80 },
    { day: 'Wed', xp: 200 },
    { day: 'Thu', xp: 60 },
    { day: 'Fri', xp: 150 },
    { day: 'Sat', xp: 340 },
    { day: 'Sun', xp: 90 },
  ]

  // In-progress skills
  const inProgressSkills = SKILLS.filter((s) => {
    const progress = lessonProgress[s.id] ?? []
    return progress.length > 0 && progress.length < s.chapters.flatMap((c) => c.lessons).length
  }).slice(0, 3)

  // Recommended skills
  const recommendedSkills = SKILLS.filter((s) => !lessonProgress[s.id]?.length).slice(0, 3)

  // Recent tutorials
  const recentTutorials = TUTORIALS.filter((t) => watchedTutorials.includes(t.id)).slice(0, 3)

  // Community activity
  const recentPosts = POSTS.filter((p) => !p.isAnnouncement).slice(0, 3)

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
                Welcome back, {CURRENT_USER.displayName}
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">
                {xpToNext === 0 ? 'You\'re at the top rank' : `${formatNumber(xpToNext)} XP from ${next.name}`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/skills')}
              >
                Continue Learning
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/xp')}
              >
                View XP <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Premium Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total XP Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Total XP</p>
                <p className="mt-1 text-2xl font-extrabold text-[var(--text)]">
                  {formatNumber(xp)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Zap className="text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Current Rank Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Current Rank</p>
                <p className="mt-1 text-2xl font-extrabold text-[var(--text)]">
                  {current.name}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Trophy className="text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Learning Streak Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Learning Streak</p>
                <p className="mt-1 text-2xl font-extrabold text-[var(--text)]">
                  {CURRENT_USER.streak} days
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Flame className="text-orange-400 text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Skills Completed Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Skills Completed</p>
                <p className="mt-1 text-2xl font-extrabold text-[var(--text)]">
                  {CURRENT_USER.skillsCompleted}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Award className="text-emerald-400 text-xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

          {/* XP Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-[var(--text)]">Progress to {next.name}</h2>
                <p className="text-sm text-[var(--text-muted)]">
                  {formatNumber(xpInRank)} / {formatNumber(xpNeededForRank)} XP in this rank
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[var(--text)]">
                  {Math.min(100, Math.round((xpInRank / xpNeededForRank) * 100))}%
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {formatNumber(xpToNext)} XP remaining
                </p>
              </div>
            </div>

            <Progress
              value={xpInRank}
              max={xpNeededForRank}
              size={10}
            />
            <div className="flex items-center justify-between mt-3 text-xs text-[var(--text-muted)]">
              <span>{current.name}</span>
              <span>{next.name}</span>
            </div>
          </motion.div>

          {/* Weekly Activity Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Weekly Activity</h2>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-300"
                onClick={() => navigate('/xp')}
              >
                View details <ArrowRight size={14} />
              </motion.button>
            </div>

            <motion.div
              className="glass-strong rounded-xl p-5 pt-0"
              style={{ backdropBlur: '8px' }}
            >
              <ActivityChart
                data={weeklyData}
                height={160}
                color="var(--var(--accent))"
              />
            </motion.div>
          </motion.section>

          {/* In-Progress Skills Section */}
          {inProgressSkills.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[var(--text)]">Continue Learning</h2>
                <motion.button
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', delay: 0.05 }}
                  className="glass-strong rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-300"
                  onClick={() => navigate('/skills')}
                >
                  View all <ArrowRight size={14} />
                </motion.button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {inProgressSkills.map((skill, i) => (
                  <SkillProgressCard key={skill.id} skill={skill} index={i} />
                ))}
              </div>
            </motion.section>
          )}

          {/* Recommended Skills Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Recommended for You</h2>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-300"
                onClick={() => navigate('/skills')}
              >
                Browse all <ArrowRight size={14} />
              </motion.button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedSkills.map((skill, i) => (
                <SkillCard key={skill.id} skill={skill} index={i} />
              ))}
            </div>
          </motion.section>

          {/* Recently Watched Tutorials */}
          {recentTutorials.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[var(--text)]">Recently Watched</h2>
                <motion.button
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', delay: 0.05 }}
                  className="glass-strong rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-300"
                  onClick={() => navigate('/tutorials')}
                >
                  View all <ArrowRight size={14} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {recentTutorials.map((t, i) => (
                  <TutorialRow key={t.id} tutorial={t} index={i} />
                ))}
              </div>
            </motion.section>
          )}

          {/* Community Activity Section */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Community Activity</h2>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-300"
                onClick={() => navigate('/community')}
              >
                View all <ArrowRight size={14} />
              </motion.button>
            </div>
            <div className="space-y-3">
              {recentPosts.map((post, i) => (
                <CommunityPostRow key={post.id} post={post} index={i} />
              ))}
            </div>
          </motion.section>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6 lg:w-80">

          {/* Rank Card */}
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
              <RadialChart
                value={xpInRank}
                max={xpNeededForRank}
                size={120}
                strokeWidth={8}
                color="var(--var(--accent))"
              >
                <div className="text-center">
                  <p className="text-2xl font-bold text-[var(--text)]">
                    {Math.min(100, Math.round((xpInRank / xpNeededForRank) * 100))}%
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">to next rank</p>
                </div>
              </RadialChart>
            </div>

            <div className="space-y-2 text-[var(--text-muted)]">
              <div className="flex justify-between">
                <span>XP in rank</span>
                <span className="font-medium text-[var(--text)]">
                  {formatNumber(xpInRank)} / {formatNumber(xpNeededForRank)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total XP</span>
                <span className="font-medium text-[var(--text)]">
                  {formatNumber(xp)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Level</span>
                <span className="font-medium text-[var(--text)]">
                  {level}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Recent Achievements</h3>

            <div className="space-y-3">
              {CURRENT_USER.achievements
                .filter((a) => a.earned)
                .slice(0, 4)
                .map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center gap-3 rounded-lg p-3 bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Star size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text)]">
                        {a.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {a.description}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {timeAgo(a.earnedAt)}
                    </span>
                  </div>
                ))}

              {CURRENT_USER.achievements
                .filter((a) => !a.earned)
                .slice(0, 2)
                .map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center gap-3 rounded-lg p-3 bg-[var(--glass-bg)] border border-[var(--glass-border)] opacity-70"
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text-muted)]"
                    >
                      <Star size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text)]">
                        {a.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {a.description}
                      </p>
                    </div>
                    <Badge variant="subtle" className="text-xs">Locked</Badge>
                  </div>
                ))}
            </div>

            <motion.button
              variant="link"
              className="w-full mt-3 text-[var(--accent)] hover:opacity-80 transition-opacity p-0"
              onClick={() => navigate('/xp')}
            >
              View all achievements <ArrowRight size={14} />
            </motion.button>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Quick Actions</h3>

            <div className="space-y-3">
              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/skills')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <BookOpen size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Start a new skill
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Browse the skill catalog
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/tutorials')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <PlayCircle size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Watch a tutorial
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Explore video library
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/community')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Users size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Join discussion
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Community feed & chat
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/xp')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Trophy size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Check leaderboard
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    See where you rank
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/creator')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <PenTool size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Creator Studio
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Publish content & tools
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

function SkillProgressCard({
  skill,
  index,
}: {
  skill: typeof SKILLS[0]
  index: number
}) {
  const { lessonProgress } = useAppStore()
  const progress = lessonProgress[skill.id] ?? []
  const total = skill.chapters.flatMap((c) => c.lessons).length
  const pct = total > 0 ? Math.round((progress.length / total) * 100) : 0
  const nextLesson = skill.chapters.flatMap((c) => c.lessons).find((l) => !progress.includes(l.id))

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * index }}
      className="glass-strong rounded-2xl p-4 border border-[var(--glass-border)] group"
      onClick={() => window.location.href = `/skills/${skill.id}`}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: skill.gradient }}
        >
          <span className="text-white text-xl">{skill.icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-[var(--text)] truncate">
            {skill.title}
          </h4>
          <p className="text-xs text-[var(--text-muted)] truncate">
            {skill.shortDescription}
          </p>
          <div className="mt-3 space-y-1.5">
            <Progress value={progress.length} max={total} size={6} />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>{progress.length} / {total} lessons</span>
              <span>{pct}%</span>
            </div>
          </div>
          {nextLesson && (
            <motion.button
              variant="ghost"
              size="sm"
              className="mt-2 w-full justify-start text-[var(--text-muted)] hover:opacity-70 transition-opacity"
            >
              Continue: {nextLesson.title} <ArrowRight size={12} />
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function SkillCard({
  skill,
  index,
}: {
  skill: typeof SKILLS[0]
  index: number
}) {
  const { lessonProgress } = useAppStore()
  const progress = lessonProgress[skill.id] ?? []
  const total = skill.chapters.flatMap((c) => c.lessons).length
  const started = progress.length > 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * index }}
      className="glass-strong rounded-2xl overflow-hidden group"
      onClick={() => window.location.href = `/skills/${skill.id}`}
    >
      <div className="relative h-48">
        <div
          class="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-violet-600"
        />
        {skill.featured && (
          <span className="absolute top-3 left-3">
            <Badge variant="default" className="text-xs"><Star size={10} className="mr-1" /> Featured</Badge>
          </span>
        )}
        {skill.trending && (
          <span
            className="absolute top-3 right-3 flex items-center gap-1 text-white text-xs"
          >
            <TrendingUp size={10} /> Trending
          </span>
        )}
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ background: skill.gradient }}
          >
            <span className="text-white text-sm">{skill.icon}</span>
          </div>
          <div>
            <h4 className="font-semibold text-[var(--text)] truncate">
              {skill.title}
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              {skill.category}
            </p>
          </div>
        </div>

        <p className="text-sm text-[var(--text-muted)] line-clamp-2">
          {skill.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="flex items-center gap-1">
            <Clock size={12} /> {skill.estimatedTime}
          </span>
          <span className="flex items-center gap-1">
            <Zap size={12} /> +{skill.xpReward} XP
          </span>
        </div>

        {started && (
          <Progress value={pct} max={100} size={4} className="mt-1" />
        )}

        <div className="flex items-center justify-between pt-2 border-t border-[var(--glass-border)]">
          <Avatar name={skill.creator.displayName} size={28} />
          <motion.button
            size="sm"
            variant={started ? 'secondary' : 'primary'}
            className="w-[120px]"
          >
            {started ? 'Continue' : 'Start'}
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

function TutorialRow({
  tutorial,
  index,
}: {
  tutorial: typeof TUTORIALS[0]
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * index }}
      className="glass-strong rounded-2xl p-3 flex items-center gap-4 group"
      onClick={() => window.location.href = `/tutorials/${tutorial.id}`}
    >
      <div className="relative flex-shrink-0 w-24 h-14 rounded-lg overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-violet-600"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-[var(--text)] truncate">
          {tutorial.title}
        </h4>
        <p className="text-xs text-[var(--text-muted)] flex items-center gap-2">
          <span>{tutorial.creator.displayName}</span>
          <span>•</span>
          <span>{tutorial.duration}</span>
          <span>•</span>
          <span>{tutorial.views.toLocaleString()} views</span>
        </p>
      </div>
      <motion.button
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-70 transition-opacity"
      >
        <PlayCircle size={18} />
      </motion.button>
    </motion.div>
  )
}

function CommunityPostRow({
  post,
  index,
}: {
  post: typeof POSTS[0]
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * index }}
      className="glass-strong rounded-2xl p-4 border border-[var(--glass-border)]"
      onClick={() => window.location.href = `/community/post/${post.id}`}
    >
      <div className="flex items-start gap-3">
        <Avatar name={post.author.displayName} size={36} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium text-[var(--text)]">
              {post.author.displayName}
            </p>
            <span className="text-xs text-[var(--text-muted)]">@{post.author.username}</span>
            <span className="text-xs text-[var(--text-muted)]">
              {timeAgo(post.postedAt)}
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--text-muted)] line-clamp-2">
            {post.content}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1">❤️ {post.likes}</span>
            <span className="flex items-center gap-1">💬 {post.comments.length}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}