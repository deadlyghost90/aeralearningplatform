import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS } from '@/data/mock/skills'
import { TUTORIALS } from '@/data/mock/tutorials'
import { POSTS } from '@/data/mock/community'
import { MOCK_USERS, rankForXp, levelForXp } from '@/data/mock/users'
import { ActivityChart, RadialChart } from '@/components/charts/ActivityChart'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Progress } from '@/components/ui/Progress'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  Award,
  Flame,
  Target,
  BookOpen,
  PlayCircle,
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
    <div className="space-y-6">
      {/* Welcome header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">Welcome back, {CURRENT_USER.displayName}</h1>
          <p className="mt-1 text-[var(--text-muted)]">
            You're {xpToNext === 0 ? 'at the top rank' : `${formatNumber(xpToNext)} XP from ${next.name}`} • Level {level}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={() => navigate('/skills')}>
            <BookOpen size={16} /> Continue Learning
          </Button>
          <Button size="sm" onClick={() => navigate('/xp')}>
            <Target size={16} /> View XP
          </Button>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          label="Total XP"
          value={formatNumber(xp)}
          icon={<Zap className="text-amber-400" />}
          trend="+2,140 this month"
        />
        <StatCard
          label="Current Rank"
          value={current.name}
          icon={<Trophy className="text-[var(--accent)]" />}
          trend={`${current.name} • ${formatNumber(xpInRank)}/${formatNumber(xpNeededForRank)} XP`}
          badge={<Badge variant="default">{current.name}</Badge>}
        />
        <StatCard
          label="Learning Streak"
          value={`${CURRENT_USER.streak} days`}
          icon={<Flame className="text-orange-400" />}
          trend={CURRENT_USER.streak > 7 ? 'On fire! 🔥' : 'Keep it going'}
        />
        <StatCard
          label="Skills Completed"
          value={CURRENT_USER.skillsCompleted}
          icon={<Award className="text-emerald-400" />}
          trend={`${CURRENT_USER.skillsInProgress} in progress`}
        />
      </motion.div>

      {/* Main content grid */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* XP Progress to next rank */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-xl p-5"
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
                <p className="text-xs text-[var(--text-faint)]">{formatNumber(xpToNext)} XP remaining</p>
              </div>
            </div>
            <Progress value={xpInRank} max={xpNeededForRank} size={10} color="var(--accent)" />
            <div className="flex items-center justify-between mt-3 text-xs text-[var(--text-faint)]">
              <span>{current.name}</span>
              <span>{next.name}</span>
            </div>
          </motion.section>

          {/* Weekly Activity */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Weekly Activity</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/xp')}>
                View details <ArrowRight size={14} />
              </Button>
            </div>
            <Card className="p-4">
              <ActivityChart data={weeklyData} height={160} />
            </Card>
          </motion.section>

          {/* In Progress Skills */}
          {inProgressSkills.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[var(--text)]">Continue Learning</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/skills')}>
                  View all <ArrowRight size={14} />
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {inProgressSkills.map((skill, i) => (
                  <SkillProgressCard key={skill.id} skill={skill} index={i} />
                ))}
              </div>
            </motion.section>
          )}

          {/* Recommended Skills */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Recommended for You</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/skills')}>
                Browse all <ArrowRight size={14} />
              </Button>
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
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[var(--text)]">Recently Watched</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/tutorials')}>
                  View all <ArrowRight size={14} />
                </Button>
              </div>
              <div className="space-y-3">
                {recentTutorials.map((t, i) => (
                  <TutorialRow key={t.id} tutorial={t} index={i} />
                ))}
              </div>
            </motion.section>
          )}

          {/* Community Activity */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Community Activity</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/community')}>
                View all <ArrowRight size={14} />
              </Button>
            </div>
            <div className="space-y-3">
              {recentPosts.map((post, i) => (
                <CommunityPostRow key={post.id} post={post} index={i} />
              ))}
            </div>
          </motion.section>
        </div>

        {/* Sidebar widgets */}
        <div className="space-y-6">
          {/* Rank Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-[var(--text-muted)]">Current Rank</p>
                <h3 className="text-xl font-bold text-[var(--text)]">{current.name}</h3>
              </div>
              <Badge variant="default" className="text-sm">{current.name}</Badge>
            </div>
            <div className="relative mx-auto mb-4" style={{ width: 120, height: 120 }}>
              <RadialChart
                value={xpInRank}
                max={xpNeededForRank}
                size={120}
                strokeWidth={8}
                color="var(--accent)"
              >
                <div className="text-center">
                  <p className="text-2xl font-bold text-[var(--text)]">
                    {Math.min(100, Math.round((xpInRank / xpNeededForRank) * 100))}%
                  </p>
                  <p className="text-xs text-[var(--text-faint)]">to next rank</p>
                </div>
              </RadialChart>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>XP in rank</span>
                <span className="font-medium text-[var(--text)]">{formatNumber(xpInRank)} / {formatNumber(xpNeededForRank)}</span>
              </div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Total XP</span>
                <span className="font-medium text-[var(--text)]">{formatNumber(xp)}</span>
              </div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Level</span>
                <span className="font-medium text-[var(--text)]">{level}</span>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-strong rounded-xl p-5"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              {CURRENT_USER.achievements
                .filter((a) => a.earned)
                .slice(0, 4)
                .map((a) => (
                  <div key={a.id} className="flex items-center gap-3 p-3 glass rounded-lg">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Star size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text)]">{a.name}</p>
                      <p className="text-xs text-[var(--text-faint)]">{a.description}</p>
                    </div>
                    <span className="text-xs text-[var(--text-faint)]">{timeAgo(a.earnedAt)}</span>
                  </div>
                ))}
              {CURRENT_USER.achievements
                .filter((a) => !a.earned)
                .slice(0, 2)
                .map((a) => (
                  <div key={a.id} className="flex items-center gap-3 p-3 glass rounded-lg opacity-50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text-faint)]">
                      <Star size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text)]">{a.name}</p>
                      <p className="text-xs text-[var(--text-faint)]">{a.description}</p>
                    </div>
                    <Badge variant="subtle" className="text-xs">Locked</Badge>
                  </div>
                ))}
            </div>
            <Button variant="link" className="w-full mt-3" onClick={() => navigate('/xp')}>
              View all achievements <ArrowRight size={14} />
            </Button>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-xl p-5"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <QuickAction
                icon={<BookOpen size={18} />}
                label="Start a new skill"
                desc="Browse the skill catalog"
                onClick={() => navigate('/skills')}
              />
              <QuickAction
                icon={<PlayCircle size={18} />}
                label="Watch a tutorial"
                desc="Explore video library"
                onClick={() => navigate('/tutorials')}
              />
              <QuickAction
                icon={<Users size={18} />}
                label="Join discussion"
                desc="Community feed & chat"
                onClick={() => navigate('/community')}
              />
              <QuickAction
                icon={<Trophy size={18} />}
                label="Check leaderboard"
                desc="See where you rank"
                onClick={() => navigate('/xp')}
              />
              <QuickAction
                icon={<PenTool size={18} />}
                label="Creator Studio"
                desc="Publish content & tools"
                onClick={() => navigate('/creator')}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  trend,
  badge,
}: {
  label: string
  value: string | number
  icon: React.ReactNode
  trend: string
  badge?: React.ReactNode
}) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-muted)]">{label}</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{value}</p>
          <p className="mt-1 text-xs text-[var(--text-faint)]">{trend}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          {icon}
        </div>
      </div>
      {badge && <div className="mt-3">{badge}</div>}
    </Card>
  )
}

function SkillProgressCard({ skill, index }: { skill: typeof SKILLS[0]; index: number }) {
  const { lessonProgress } = useAppStore()
  const progress = lessonProgress[skill.id] ?? []
  const total = skill.chapters.flatMap((c) => c.lessons).length
  const pct = total > 0 ? Math.round((progress.length / total) * 100) : 0
  const nextLesson = skill.chapters.flatMap((c) => c.lessons).find((l) => !progress.includes(l.id))

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="glass-strong rounded-xl p-4 group"
      onClick={() => window.location.href = `/skills/${skill.id}`}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ background: skill.gradient }}
        >
          <span className="text-white text-xl">{skill.icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-[var(--text)] truncate">{skill.title}</h4>
          <p className="text-xs text-[var(--text-muted)] truncate">{skill.shortDescription}</p>
          <div className="mt-3 space-y-1.5">
            <Progress value={progress.length} max={total} size={6} />
            <div className="flex justify-between text-xs text-[var(--text-faint)]">
              <span>{progress.length} / {total} lessons</span>
              <span>{pct}%</span>
            </div>
          </div>
          {nextLesson && (
            <Button variant="ghost" size="sm" className="mt-2 w-full justify-start opacity-0 group-hover:opacity-100 transition-opacity">
              Continue: {nextLesson.title} <ArrowRight size={12} />
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function SkillCard({ skill, index }: { skill: typeof SKILLS[0]; index: number }) {
  const { lessonProgress } = useAppStore()
  const progress = lessonProgress[skill.id] ?? []
  const total = skill.chapters.flatMap((c) => c.lessons).length
  const pct = total > 0 ? Math.round((progress.length / total) * 100) : 0
  const started = progress.length > 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="glass-strong rounded-xl overflow-hidden group"
      onClick={() => window.location.href = `/skills/${skill.id}`}
    >
      <div className="relative h-40">
        <div className="absolute inset-0 bg-gradient-to-br" style={{ background: skill.gradient }} />
        {skill.featured && (
          <span className="absolute top-3 left-3">
            <Badge variant="default" className="text-xs">Featured</Badge>
          </span>
        )}
        {skill.trending && (
          <span className="absolute top-3 right-3 flex items-center gap-1 text-white text-xs">
            <TrendingUp size={10} /> Trending
          </span>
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
            <h4 className="font-semibold text-[var(--text)] truncate">{skill.title}</h4>
            <p className="text-xs text-[var(--text-faint)]">{skill.category}</p>
          </div>
        </div>
        <p className="text-sm text-[var(--text-muted)] line-clamp-2">{skill.shortDescription}</p>
        <div className="flex items-center gap-3 text-xs text-[var(--text-faint)]">
          <span className="flex items-center gap-1"><Clock size={12} /> {skill.estimatedTime}</span>
          <span className="flex items-center gap-1"><Zap size={12} /> +{skill.xpReward} XP</span>
        </div>
        {started && (
          <Progress value={pct} max={100} size={4} className="mt-1" />
        )}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--glass-border)]">
          <Avatar name={skill.creator.displayName} size={28} />
          <Button size="sm" variant={started ? 'secondary' : 'primary'} className="w-[100px]">
            {started ? 'Continue' : 'Start'}
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

function TutorialRow({ tutorial, index }: { tutorial: typeof TUTORIALS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * index }}
      className="glass-strong rounded-xl p-3 flex items-center gap-4 group"
      onClick={() => window.location.href = `/tutorials/${tutorial.id}`}
    >
      <div className="relative flex-shrink-0 w-24 h-14 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-[var(--text)] truncate">{tutorial.title}</h4>
        <p className="text-xs text-[var(--text-faint)] flex items-center gap-2">
          <span>{tutorial.creator.displayName}</span>
          <span>•</span>
          <span>{tutorial.duration}</span>
          <span>•</span>
          <span>{tutorial.views.toLocaleString()} views</span>
        </p>
      </div>
      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
        <PlayCircle size={18} />
      </Button>
    </motion.div>
  )
}

function CommunityPostRow({ post, index }: { post: typeof POSTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * index }}
      className="glass-strong rounded-xl p-4"
      onClick={() => window.location.href = `/community/post/${post.id}`}
    >
      <div className="flex items-start gap-3">
        <Avatar name={post.author.displayName} size={36} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium text-[var(--text)]">{post.author.displayName}</p>
            <span className="text-xs text-[var(--text-faint)]">@{post.author.username}</span>
            <span className="text-xs text-[var(--text-faint)]">{timeAgo(post.postedAt)}</span>
          </div>
          <p className="mt-1 text-sm text-[var(--text-muted)] line-clamp-2">{post.content}</p>
          <div className="mt-2 flex items-center gap-4 text-xs text-[var(--text-faint)]">
            <span className="flex items-center gap-1">❤️ {post.likes}</span>
            <span className="flex items-center gap-1">💬 {post.comments.length}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function QuickAction({ icon, label, desc, onClick }: { icon: React.ReactNode; label: string; desc: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] transition-colors"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">{icon}</span>
      <div>
        <p className="font-medium text-[var(--text)]">{label}</p>
        <p className="text-xs text-[var(--text-faint)]">{desc}</p>
      </div>
    </button>
  )
}